(() => {
  const gallery = document.querySelector('.project-work-gallery');
  const lightbox = document.getElementById('projectLightbox');
  if (!gallery || !lightbox) return;

  const projectFolder = gallery.dataset.projectFolder;
  if (!projectFolder) {
    throw new Error('Project gallery is missing its project folder.');
  }
  const projectImagePrefix = `../images/${projectFolder}/`;
  const galleryFigures = Array.from(gallery.querySelectorAll('figure'));
  galleryFigures.forEach(figure => {
    const source = figure.querySelector('img')?.getAttribute('src') || '';
    if (!source.startsWith(projectImagePrefix)) {
      throw new Error(`Gallery image must be inside ${projectFolder}: ${source}`);
    }
  });

  function getFigureInfo(figure) {
    const image = figure.querySelector('img');
    const caption = figure.querySelector('figcaption');
    const subtitleText = (caption?.querySelector('i')?.textContent.trim() || '')
      .replace(/^\d+\s*[—-]\s*/, '');
    const titleText = caption
      ? caption.cloneNode(true).textContent.replace(subtitleText, '').trim()
      : image?.alt || '';

    return {
      src: image?.getAttribute('src') || '',
      alt: image?.alt || titleText,
      subtitle: subtitleText,
      title: titleText,
      note: figure.dataset.note || '',
      href: figure.dataset.href || ''
    };
  }

  function getLightboxFiles(figure) {
    return (figure?.dataset.images || '')
      .split(',')
      .map(file => file.trim())
      .filter(Boolean);
  }

  function buildLightboxImages(trigger) {
    const files = getLightboxFiles(trigger);
    if (!files.length) {
      return galleryFigures.map(getFigureInfo).filter(image => image.src);
    }
    const base = getFigureInfo(trigger);
    return files.map(file => {
      const name = file.replace(/\.[^.]+$/, '');
      return {
        src: projectImagePrefix + file,
        alt: base.alt || `作品图片 ${name}`,
        subtitle: base.subtitle || `IMAGE ${name}`,
        title: base.title || `作品图片 ${name}`,
        note: base.note,
        href: base.href
      };
    });
  }

  const flow = lightbox.querySelector('.lb-flow');
  const stage = lightbox.querySelector('.lb-stage');
  const closeButton = lightbox.querySelector('.lb-close');
  const previousButton = lightbox.querySelector('.lb-prev');
  const nextButton = lightbox.querySelector('.lb-next');
  const count = lightbox.querySelector('.lb-count');
  const subtitle = lightbox.querySelector('.lb-sub');
  const title = lightbox.querySelector('.lb-title');
  const note = lightbox.querySelector('.lb-note');

  let images = [];
  let slides = [];
  let activeIndex = 0;
  let pointerStart = null;
  let returnFocus = null;
  let lbDestination = '';

  function layoutSlides() {
    if (!slides.length) return;
    const step = (slides[0].offsetWidth || 400) * 0.56;

    slides.forEach((slide, index) => {
      let distance = index - activeIndex;
      if (images.length > 2) {
        if (distance > images.length / 2) distance -= images.length;
        if (distance < -images.length / 2) distance += images.length;
      }

      const offset = Math.abs(distance);
      slide.style.setProperty('--x', `${distance * step}px`);
      slide.style.setProperty('--s', distance === 0 ? 1 : Math.max(0.55, 1 - offset * 0.18));
      slide.style.setProperty('--o', distance === 0 ? 1 : Math.max(0, 0.85 - offset * 0.32));
      slide.style.zIndex = String(100 - offset);
      slide.style.pointerEvents = offset > 2 ? 'none' : '';
      slide.classList.toggle('is-active', distance === 0);
    });
  }

  function showImage(index) {
    if (!images.length) return;
    activeIndex = (index + images.length) % images.length;
    const image = images[activeIndex];

    subtitle.textContent = image.subtitle;
    title.textContent = image.note;
    title.hidden = !image.note;
    note.textContent = '';
    note.hidden = true;
    count.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(images.length).padStart(2, '0')}`;
    count.hidden = images.length < 2;
    previousButton.hidden = images.length < 2;
    nextButton.hidden = images.length < 2;
    layoutSlides();
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-lock');
    images = [];
    slides = [];
    lbDestination = '';
    flow.replaceChildren();
    if (returnFocus) returnFocus.focus();
  }

  function openLightbox(index, trigger) {
    const files = getLightboxFiles(trigger);
    images = buildLightboxImages(trigger);

    if (!images.length) return;
    const triggerFile = (trigger?.querySelector('img')?.getAttribute('src') || '').split('/').pop();
    const active = files.length ? Math.max(0, files.indexOf(triggerFile)) : index;
    returnFocus = trigger;
    lbDestination = trigger?.dataset.href || '';
    flow.replaceChildren(...images.map(image => {
      const slide = document.createElement('div');
      const slideImage = document.createElement('img');
      slide.className = 'lb-slide';
      slideImage.src = image.src;
      slideImage.alt = image.alt;
      slideImage.draggable = false;
      slide.append(slideImage);
      slide.addEventListener('click', () => {
        const slideIndex = Number(slide.dataset.index);
        if (lbDestination || (image.href && slideIndex === activeIndex)) {
          window.location.href = lbDestination || image.href;
          return;
        }
        if (slideIndex !== activeIndex) showImage(slideIndex);
      });
      return slide;
    }));

    slides = Array.from(flow.querySelectorAll('.lb-slide'));
    slides.forEach((slide, slideIndex) => {
      slide.dataset.index = String(slideIndex);
    });

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-lock');
    showImage(active);
    requestAnimationFrame(layoutSlides);
    closeButton.focus();
  }

  function move(direction) {
    showImage(activeIndex + direction);
  }

  gallery.querySelectorAll('figure').forEach(figure => {
    figure.tabIndex = 0;
    figure.setAttribute('role', 'button');
    figure.setAttribute('aria-label', `放大查看：${figure.querySelector('img')?.alt || ''}`);
  });

  gallery.addEventListener('click', event => {
    const figure = event.target.closest('figure');
    if (!figure || !gallery.contains(figure)) return;
    openLightbox(galleryFigures.indexOf(figure), figure);
  });

  gallery.addEventListener('keydown', event => {
    const figure = event.target.closest('figure');
    if (!figure || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    openLightbox(galleryFigures.indexOf(figure), figure);
  });

  closeButton.addEventListener('click', closeLightbox);
  previousButton.addEventListener('click', () => move(-1));
  nextButton.addEventListener('click', () => move(1));
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) closeLightbox();
  });

  stage.addEventListener('pointerdown', event => {
    if (event.target.closest('.lb-arrow')) return;
    pointerStart = event.clientX;
  });
  stage.addEventListener('pointerup', event => {
    if (pointerStart === null) return;
    const distance = event.clientX - pointerStart;
    pointerStart = null;
    if (distance > 40) move(-1);
    if (distance < -40) move(1);
  });
  stage.addEventListener('pointercancel', () => {
    pointerStart = null;
  });

  document.addEventListener('keydown', event => {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  });

  window.addEventListener('resize', () => {
    if (lightbox.classList.contains('open')) layoutSlides();
  });
})();
