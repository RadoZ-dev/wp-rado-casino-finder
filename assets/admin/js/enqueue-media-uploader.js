( () => {
  window.addEventListener( 'load', () => {
    let frame;
    
    const uploadBtn = document.querySelector('.casino-logo-upload-btn');
    const removeBtn = document.querySelector('.casino-logo-remove-btn');
    const logoInput = document.getElementById('casino_logo');
    const logoPreview = document.querySelector('.casino-logo-preview');
    const logoImg = document.querySelector('.casino-logo-preview img');
    
    if (!uploadBtn || !removeBtn || !logoInput || !logoPreview || !logoImg) {
        return;
    }
    
    uploadBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        if (frame) {
            frame.open();
            return;
        }
        
        frame = wp.media({
            title: casinoMediaUploader.selectLogoTitle,
            button: {
                text: casinoMediaUploader.useImageText
            },
            multiple: false
        });
        
        frame.on('select', function() {
            const attachment = frame.state().get('selection').first().toJSON();
            logoInput.value = attachment.id;
            logoImg.src = attachment.url;
            logoPreview.style.display = 'block';
            removeBtn.style.display = 'inline-block';
        });
        
        frame.open();
    });
    
    removeBtn.addEventListener('click', function(e) {
        e.preventDefault();
        logoInput.value = '';
        logoPreview.style.display = 'none';
        removeBtn.style.display = 'none';
    });
  } );
} )();
