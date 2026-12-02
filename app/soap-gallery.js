'use client';

import Image from 'next/image';
import { useLayoutEffect, useRef, useState } from 'react';

const soaps = [
  {
    id: 'three-bar',
    name: 'Three-bar set',
    description: 'Three oval perfume soap bars, each embossed with the L’Amour name.',
    image: {
      src: '/assets/three-bar-set.jpg',
      alt: 'L’Amour three-bar box with yellow and green bars inside and a pink bar beside it',
      width: 1024,
      height: 1024,
    },
  },
  {
    id: 'six-bar',
    name: 'Six-bar set',
    description: 'Six embossed perfume soap bars. Each bar weighs 200 g, for 1,200 g total.',
    image: {
      src: '/assets/six-bar-set.jpg',
      alt: 'L’Amour six-bar box with pink, yellow, and green bars and a pink bar beside it',
      width: 1024,
      height: 1024,
    },
    boxPhoto: {
      src: '/assets/six-bar-box.jpg',
      alt: 'Front of the six-bar box showing the bars and the 1,200 g net weight on the label',
      width: 958,
      height: 1280,
    },
  },
];

export default function SoapGallery() {
  const [selectedSoap, setSelectedSoap] = useState(null);
  const [showBoxPhoto, setShowBoxPhoto] = useState(false);
  const dialogRef = useRef(null);
  const selectedButtonRef = useRef(null);
  const detailPhoto = showBoxPhoto ? selectedSoap?.boxPhoto : selectedSoap?.image;

  useLayoutEffect(() => {
    if (selectedSoap) dialogRef.current.showModal();
  }, [selectedSoap]);

  function openDetails(soap, button) {
    selectedButtonRef.current = button;
    setSelectedSoap(soap);
  }

  function closeDetails() {
    dialogRef.current.close();
    setSelectedSoap(null);
    setShowBoxPhoto(false);
    selectedButtonRef.current?.focus();
  }

  function closeFromKeyboard(event) {
    event.preventDefault();
    closeDetails();
  }

  function closeFromBackdrop(event) {
    if (event.target !== event.currentTarget) return;

    const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
    const outside = event.clientX < left || event.clientX > right ||
      event.clientY < top || event.clientY > bottom;

    if (outside) closeDetails();
  }

  return (
    <>
      <div className="soap-grid">
        {soaps.map((soap) => (
          <button
            key={soap.id}
            className="soap-card"
            type="button"
            data-soap={soap.id}
            aria-haspopup="dialog"
            onClick={(event) => openDetails(soap, event.currentTarget)}
          >
            <span className="soap-photo">
              <Image {...soap.image} alt="" />
            </span>
            <span className="soap-caption">
              <span className="soap-name">{soap.name}</span>
              <span className="soap-open" aria-hidden="true">+</span>
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="soap-dialog"
        aria-labelledby={selectedSoap ? 'bar-title' : undefined}
        aria-describedby={selectedSoap ? 'bar-description' : undefined}
        onCancel={closeFromKeyboard}
        onClick={closeFromBackdrop}
      >
        {selectedSoap && (
          <>
            <button className="dialog-close" type="button" aria-label="Close soap details" onClick={closeDetails}>
              <span aria-hidden="true">×</span>
            </button>
            <div className="dialog-content">
              <Image className="dialog-photo" {...detailPhoto} />
              <div className="dialog-copy">
                <p className="eyebrow">Perfume soap</p>
                <h2 id="bar-title">{selectedSoap.name}</h2>
                <p id="bar-description">{selectedSoap.description}</p>
                {selectedSoap.boxPhoto && (
                  <div className="photo-options" role="group" aria-label="Product photos">
                    <button type="button" aria-pressed={!showBoxPhoto} onClick={() => setShowBoxPhoto(false)}>
                      Product view
                    </button>
                    <button type="button" aria-pressed={showBoxPhoto} onClick={() => setShowBoxPhoto(true)}>
                      Box photo
                    </button>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
