import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const galleryList = document.querySelector('.gallery');
const loader = document.querySelector('.loader');

const lightBox = GLightbox({
  selector: '.gallery a',
  loop: true,
});

export const createGallery = images => {
  const markup = images
    .map(
      ({
        webformatURL,
        largeImageURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) =>
        `<li class="gallery-item"><a class="gallery-link" data-description="${tags}" data-title="${tags}" href="${largeImageURL}"><img class="gallery-image" src="${webformatURL}" alt="${tags}"/></a><ul class="info-list"><li class="info-item"><b>Likes</b><span>${likes}</span></li><li class="info-item"><b>Views</b><span>${views}</span></li><li class="info-item"><b>Comments</b><span>${comments}</span></li><li class="info-item"><b>Downloads</b><span>${downloads}</span></li></ul></li>`
    )
    .join('');
  galleryList.insertAdjacentHTML('beforeend', markup);
  lightBox.reload();
};
export const clearGallery = () => (galleryList.innerHTML = '');
export const showLoader = () => loader.classList.remove('is-hidden');
export const hideLoader = () => loader.classList.add('is-hidden');
