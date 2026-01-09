( () => {
    window.addEventListener( 'load', () => {
        const quiz = document.querySelector( '.online-casino-finder-quiz' );
        if ( ! quiz ) return;

        const form = quiz.querySelector( '.online-casino-finder-quiz__quiz-form' );
        const steps = quiz.querySelectorAll( '.online-casino-finder-quiz__quiz-step' );

        const collectAnswers = () => {
            const data = {};
            form.querySelectorAll( 'input:checked' ).forEach( input => {
                data[ input.name ] = input.value;
            } );
            return data;
        };

        const resetForm = () => {
            form.reset();
        };

        const showForm = () => {
            form.style.display = 'block';
        };

        const hideForm = () => {
            form.style.display = 'none';
        };

        // Handle radio button changes
        form.addEventListener( 'change', e => {
            if ( e.target.type !== 'radio' ) return;

            if ( ! window.QuizStepManager ) return;

            const isLastStep = window.QuizStepManager.goToNextStep();
            
            if ( isLastStep && window.QuizSubmission ) {
                window.QuizSubmission.submit();
            }
        } );

        // Expose API
        window.QuizFormHandler = {
            collectAnswers,
            resetForm,
            showForm,
            hideForm
        };
    } );
} )();
