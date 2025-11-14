function spinPage() {
  const body = document.body;
  let rotation = 0;
  let scale = 1;
  let scaleDirection = 1; // 1 for growing, -1 for shrinking

  function animateSpinAndScale() {
    // Update rotation
    rotation += 5; // Adjust this value to control spin speed

    // Update scale
    scale += scaleDirection * 0.01; // Adjust 0.01 to control scale speed/smoothness

    // Reverse scale direction when limits are reached (e.g., between 0.8 and 1.2)
    if (scale >= 1.2 || scale <= 0.8) {
      scaleDirection *= -1; // Corrected the string to number
    }

    // Apply both transformations
    body.style.transform = `rotate(${rotation}deg) scale(${scale})`;

    // Request the next animation frame
    requestAnimationFrame(animateSpinAndScale);
  }

  // Start the animation
  animateSpinAndScale();
}

function tintPage() {
  // Create the overlay element
  const overlay = document.createElement('div');
  Object.assign(overlay.style, {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none', // Allows interaction with elements beneath the overlay
    zIndex: 9999, // Ensures the overlay is on top
  });
  document.body.appendChild(overlay);

  function changeTint() {
    // Generate a random RGB color
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    // Apply the color with 50% opacity (0.5)
    overlay.style.backgroundColor = `rgba(${r}, ${g}, ${b}, 0.5)`;
  }

  // Initial tint application
  changeTint();

  // Change the tint every second
  setInterval(changeTint, 1000);
}

// Call the functions to initiate the effects
spinPage();
tintPage();
