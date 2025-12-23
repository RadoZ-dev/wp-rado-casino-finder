( () => {
  window.addEventListener( 'load', () => {
    let fieldIndex = window.casinoMetaFields?.fieldIndex || 0;
    const i18n = window.casinoMetaFields?.i18n || {};

    const addFieldBtn = document.getElementById( 'add-field' );
    const fieldsRepeater = document.querySelector( '.custom-meta-fields-repeater' );

    if ( addFieldBtn ) {
      addFieldBtn.addEventListener( 'click', () => {
        const newField = document.createElement( 'div' );
        newField.className = 'custom-meta-fields-repeater__field-row';
        newField.style.cssText = 'border: 1px solid #ddd; padding: 15px; margin-bottom: 15px; background: #f9f9f9;';
        newField.innerHTML = `
          <div style="display: flex; gap: 10px; align-items: center; margin-bottom: 10px;">
            <label style="min-width: 120px;"><strong>${i18n.fieldHeading || 'Field Heading:'}:</strong></label>
            <input type="text" name="fields[${fieldIndex}][heading]" style="flex: 1;" placeholder="Enter field heading">
            <label style="min-width: 100px;"><strong>${i18n.fieldLabel || 'Field Label:'}:</strong></label>
            <input type="text" name="fields[${fieldIndex}][label]" style="width: 20%;" placeholder="Enter field label">
            <input type="hidden" name="fields[${fieldIndex}][type]" value="dropdown">
            <button type="button" class="button remove-field">× ${i18n.removeField || 'Remove Field'}</button>
          </div>
          
          <div style="margin-left: 20px; padding: 10px; background: #fff; border: 1px solid #e0e0e0;">
            <strong>${i18n.dropdownOptions || 'Dropdown Options:'}</strong>
            <div class="custom-meta-fields-repeater__options-repeater" style="margin-top: 10px;"></div>
            <button type="button" class="button add-option" style="margin-top: 5px;">+ ${i18n.addOption || 'Add Option'}</button>
          </div>
        `;
        fieldsRepeater.appendChild( newField );
        fieldIndex++;
      } );
    }

    document.addEventListener( 'click', ( e ) => {
      if ( e.target.classList.contains( 'remove-field' ) ) {
        e.target.closest( '.custom-meta-fields-repeater__field-row' ).remove();
      }

      if ( e.target.classList.contains( 'add-option' ) ) {
        const fieldRow = e.target.closest( '.custom-meta-fields-repeater__field-row' );
        const fieldRows = Array.from( fieldsRepeater.children );
        const fieldIdx = fieldRows.indexOf( fieldRow );
        const optionsContainer = e.target.previousElementSibling;
        const optionIndex = optionsContainer.querySelectorAll( '.custom-meta-fields-repeater__option-row' ).length;
        
        const newOption = document.createElement( 'div' );
        newOption.className = 'custom-meta-fields-repeater__option-row';
        newOption.style.cssText = 'display: flex; gap: 5px; margin-bottom: 5px;';
        newOption.innerHTML = `
          <input type="text" name="fields[${fieldIdx}][options][${optionIndex}]" placeholder="Option value" style="flex: 1;">
          <button type="button" class="button remove-option">×</button>
        `;
        optionsContainer.appendChild( newOption );
      }

      if ( e.target.classList.contains( 'remove-option' ) ) {
        e.target.closest( '.custom-meta-fields-repeater__option-row' ).remove();
      }
    } );
  } );
} )();
