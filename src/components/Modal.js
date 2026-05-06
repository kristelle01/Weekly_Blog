import React, { useState, useEffect } from 'react';

const Modal = ({ isOpen, onClose, post }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else if (isOpen) {
          onClose();
        }
      }
    };

    if (isOpen || lightboxOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, lightboxOpen, onClose]);

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const navigateImage = (direction) => {
    if (!post || !post.images) return;
    
    const newIndex = direction === 'next' 
      ? (currentImageIndex + 1) % post.images.length
      : (currentImageIndex - 1 + post.images.length) % post.images.length;
    
    setCurrentImageIndex(newIndex);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      if (lightboxOpen) {
        closeLightbox();
      } else {
        onClose();
      }
    }
  };

  if (!isOpen || !post) return null;

  const images = post.images || [];

  return (
    <>
      {/* Main Modal */}
      <div className={`modal-overlay ${isOpen ? 'active' : ''}`} onClick={handleOverlayClick}>
        <div className="modal" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={onClose}>&times;</button>
          <div className="modal-content">
            <div className="modal-header">
              <span className="modal-badge">{post.date}</span>
              <h3 className="modal-title">{post.title}</h3>
            </div>
            <div className="modal-layout">
              <div className="modal-body">
                <div dangerouslySetInnerHTML={{ __html: post.content }} />
              </div>
              <div className="modal-gallery">
                {images.length > 0 ? (
                  images.map((src, idx) => (
                    <div key={idx} className="modal-gallery-item">
                      <img 
                        src={src} 
                        alt={`${post.title} - Image ${idx + 1}`}
                        onClick={() => openLightbox(idx)}
                        onError={(e) => {
                          e.target.style.opacity = '0';
                        }}
                      />
                    </div>
                  ))
                ) : (
                  <div className="modal-gallery-item" style={{ 
                    background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 50%, #6d28d9 100%)' 
                  }}></div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && images.length > 0 && (
        <div className="lightbox-overlay active" onClick={handleOverlayClick}>
          <img 
            src={images[currentImageIndex]} 
            alt={`${post.title} - Image ${currentImageIndex + 1}`}
            className="lightbox-img"
          />
          
          <button className="lightbox-close" onClick={closeLightbox}>&times;</button>
          
          {images.length > 1 && (
            <>
              <button className="lightbox-nav lightbox-prev" onClick={(e) => {
                e.stopPropagation();
                navigateImage('prev');
              }}>
                &#10094;
              </button>
              <button className="lightbox-nav lightbox-next" onClick={(e) => {
                e.stopPropagation();
                navigateImage('next');
              }}>
                &#10095;
              </button>
            </>
          )}
          
          <div className="lightbox-caption">
            {post.title} - Image {currentImageIndex + 1}
          </div>
          
          {images.length > 1 && (
            <div className="lightbox-counter">
              {currentImageIndex + 1} / {images.length}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default Modal;
