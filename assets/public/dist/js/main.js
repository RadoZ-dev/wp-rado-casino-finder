/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ 43
() {

(() => {
  window.addEventListener('load', () => {
    const quiz = document.querySelector('.online-casino-finder-quiz');
    if (!quiz) return;
    const resultDiv = quiz.querySelector('.online-casino-finder-quiz__result');
    const steps = quiz.querySelectorAll('.online-casino-finder-quiz__quiz-step');
    let originalLastStepHTML = steps[steps.length - 1].innerHTML;
    let originalResultHTML = resultDiv.innerHTML;
    const showResult = () => {
      resultDiv.style.display = 'flex';
    };
    const hideResult = () => {
      resultDiv.style.display = 'none';
    };
    const renderCasinoResult = casino => {
      const logoImg = resultDiv.querySelector('.online-casino-finder-quiz__result-casino-logo');
      const logoLink = resultDiv.querySelector('.online-casino-finder-quiz__result-logo');
      const slotGamesCount = resultDiv.querySelector('.online-casino-finder-quiz__result-slot-games-count');
      const packagesValue = resultDiv.querySelector('.online-casino-finder-quiz__result-packages-yes-or-no');
      const vipValue = resultDiv.querySelector('.online-casino-finder-quiz__result-vip-yes-or-no');
      const offer = resultDiv.querySelector('.online-casino-finder-quiz__result-offer');
      const bonusCode = resultDiv.querySelector('.online-casino-finder-quiz__result-bonus-code');
      const postLink = resultDiv.querySelector('.online-casino-finder-quiz__result-post-link');
      const affiliateBtn = resultDiv.querySelector('.online-casino-finder-quiz__result-affiliate-button');
      const casinoNameSpans = resultDiv.querySelectorAll('.online-casino-finder-quiz__casino-name');
      if (logoImg && casino.logo) {
        logoImg.src = casino.logo;
        logoImg.alt = casino.name;
      }
      if (logoLink && casino.affiliateLink) {
        logoLink.href = casino.affiliateLink;
      }
      if (slotGamesCount) {
        slotGamesCount.textContent = casino.numberOfSlotGames || '0';
      }
      if (packagesValue) {
        packagesValue.textContent = casino.packages || 'N/A';
      }
      if (vipValue) {
        vipValue.textContent = casino.vip || 'N/A';
      }
      if (offer) {
        offer.textContent = casino.offer || '';
      }
      if (bonusCode) {
        bonusCode.textContent = casino.bonusCode || '';
        bonusCode.style.cursor = 'pointer';
        bonusCode.addEventListener('click', () => {
          const originalText = bonusCode.textContent;
          navigator.clipboard.writeText(originalText).then(() => {
            bonusCode.textContent = 'COPIED!';
            setTimeout(() => {
              bonusCode.textContent = originalText;
            }, 2000);
          }).catch(err => {
            console.error('Failed to copy:', err);
          });
        });
      }
      if (postLink) {
        postLink.href = casino.permalink;
      }
      if (casinoNameSpans.length > 0) {
        casinoNameSpans.forEach(span => {
          span.textContent = casino.name;
        });
      }
      if (affiliateBtn && casino.affiliateLink) {
        affiliateBtn.href = casino.affiliateLink;
      }
      showResult();
    };
    const renderMessage = message => {
      resultDiv.innerHTML = '<p style="text-align: center; padding: 2em;">' + message + '</p>';
      resultDiv.style.display = 'block';
    };
    const restoreOriginalContent = () => {
      const lastStep = steps[steps.length - 1];
      lastStep.innerHTML = originalLastStepHTML;
      resultDiv.innerHTML = originalResultHTML;
      hideResult();
    };

    // Expose API
    window.QuizResultRenderer = {
      renderCasinoResult,
      renderMessage,
      restoreOriginalContent,
      showResult,
      hideResult
    };
  });
})();

/***/ },

/***/ 45
() {

(() => {
  window.addEventListener('load', () => {
    const quiz = document.querySelector('.online-casino-finder-quiz');
    if (!quiz) return;
    const backBtn = quiz.querySelector('.online-casino-finder-quiz__back-button');
    const startOverBtn = quiz.querySelector('.online-casino-finder-quiz__start-over-button');
    const steps = quiz.querySelectorAll('.online-casino-finder-quiz__quiz-step');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        if (!window.QuizStepManager) return;
        if (window.QuizStepManager.getCurrentStep() === 0) return;
        if (window.QuizStepManager.isShowingResults()) {
          if (window.QuizResultRenderer) {
            window.QuizResultRenderer.restoreOriginalContent();
          }
          window.QuizStepManager.setShowingResults(false);
          if (window.QuizFormHandler) {
            window.QuizFormHandler.showForm();
          }
          window.QuizStepManager.setActiveStep(window.QuizStepManager.getCurrentStep());
          return;
        }
        window.QuizStepManager.goToPreviousStep();
      });
    }
    if (startOverBtn) {
      startOverBtn.addEventListener('click', () => {
        if (!window.QuizStepManager) return;
        if (window.QuizResultRenderer) {
          window.QuizResultRenderer.restoreOriginalContent();
        }
        window.QuizStepManager.setShowingResults(false);
        if (window.QuizFormHandler) {
          window.QuizFormHandler.resetForm();
          window.QuizFormHandler.showForm();
        }
        window.QuizStepManager.resetToFirstStep();
        if (window.QuizStepIndicator) {
          window.QuizStepIndicator.updateStates(0);
        }
      });
    }
  });
})();

/***/ },

/***/ 104
() {

(() => {
  window.addEventListener('load', () => {
    const quiz = document.querySelector('.online-casino-finder-quiz');
    if (!quiz) return;
    const indicators = quiz.querySelectorAll('.online-casino-finder-quiz__step-indicator-item');
    const createConnectingLines = () => {
      indicators.forEach((indicator, index) => {
        if (index < indicators.length - 1) {
          const lineDiv = document.createElement('div');
          lineDiv.className = 'online-casino-finder-quiz__step-indicator-connecting-line';
          indicator.prepend(lineDiv);
        }
      });
    };
    const positionConnectingLines = () => {
      indicators.forEach((indicator, index) => {
        if (index >= indicators.length - 1) return;
        const currentNumber = indicator.querySelector('.online-casino-finder-quiz__step-indicator-number');
        if (!currentNumber) return;
        const numberHeight = currentNumber.offsetHeight;
        const fontSize = parseFloat(window.getComputedStyle(indicator).fontSize);
        const lineHeightPx = fontSize * 0.25;
        const bottomPosition = numberHeight / 2 - lineHeightPx / 2;
        const lineDiv = indicator.querySelector('.online-casino-finder-quiz__step-indicator-connecting-line');
        if (lineDiv) {
          lineDiv.style.bottom = `${bottomPosition}px`;
        }
      });
    };
    const updateIndicatorStates = currentIndex => {
      indicators.forEach((indicator, idx) => {
        indicator.classList.remove('is-active', 'is-completed');
        if (idx < currentIndex) {
          indicator.classList.add('is-completed');
        }
      });
      if (indicators[currentIndex]) {
        indicators[currentIndex].classList.add('is-active');
      }
    };
    const setAllCompleteExceptLast = () => {
      indicators.forEach((indicator, idx) => {
        indicator.classList.remove('is-active');
        if (idx < indicators.length - 1) {
          indicator.classList.add('is-completed');
        }
      });
      indicators[indicators.length - 1].classList.add('is-active');
    };

    // Initialize
    createConnectingLines();
    positionConnectingLines();
    window.addEventListener('resize', positionConnectingLines);

    // Expose API
    window.QuizStepIndicator = {
      updateStates: updateIndicatorStates,
      setAllCompleteExceptLast: setAllCompleteExceptLast
    };
  });
})();

/***/ },

/***/ 332
() {

(() => {
  window.addEventListener('load', () => {
    const quiz = document.querySelector('.online-casino-finder-quiz');
    if (!quiz) return;
    const submitQuiz = () => {
      if (!window.QuizFormHandler) return;
      const answers = window.QuizFormHandler.collectAnswers();
      const data = new FormData();
      data.append('action', 'wp_rado_casino_finder_get_quiz_result');
      Object.entries(answers).forEach(([key, value]) => {
        data.append(key, value);
      });
      if (window.QuizStepIndicator) {
        window.QuizStepIndicator.setAllCompleteExceptLast();
      }
      if (typeof wpRadoCasinoFinderQuiz === 'undefined') {
        console.error('wpRadoCasinoFinderQuiz is not defined');
        alert('Configuration error. Please refresh the page.');
        return;
      }
      fetch(wpRadoCasinoFinderQuiz.ajaxUrl, {
        method: 'POST',
        credentials: 'same-origin',
        body: data
      }).then(res => {
        if (!res.ok) {
          throw new Error(`Network response was not ok: ${res.status} ${res.statusText}`);
        }
        return res.json();
      }).then(res => {
        handleResponse(res);
      }).catch(error => {
        console.error('Quiz submission error:', error);
        handleError();
      });
    };
    const handleResponse = res => {
      if (!window.QuizFormHandler || !window.QuizResultRenderer || !window.QuizStepManager) return;
      window.QuizFormHandler.hideForm();
      if (res.success && res.data && res.data.casino) {
        window.QuizResultRenderer.renderCasinoResult(res.data.casino);
      } else if (res.data && res.data.message) {
        window.QuizResultRenderer.renderMessage(res.data.message);
      } else {
        window.QuizResultRenderer.renderMessage('An error occurred. Please try again.');
      }
      window.QuizStepManager.setShowingResults(true);
      if (window.QuizStepIndicator) {
        const totalSteps = window.QuizStepManager.getTotalSteps();
        window.QuizStepManager.setActiveStep(totalSteps);
      }
    };
    const handleError = () => {
      if (!window.QuizFormHandler || !window.QuizResultRenderer) return;
      window.QuizFormHandler.hideForm();
      window.QuizResultRenderer.renderMessage('An error occurred. Please try again.');
    };

    // Expose API
    window.QuizSubmission = {
      submit: submitQuiz
    };
  });
})();

/***/ },

/***/ 430
() {

(() => {
  window.addEventListener('load', () => {
    const quiz = document.querySelector('.online-casino-finder-quiz');
    if (!quiz) return;
    const steps = quiz.querySelectorAll('.online-casino-finder-quiz__quiz-step');
    const backBtn = quiz.querySelector('.online-casino-finder-quiz__back-button');
    const startOverBtn = quiz.querySelector('.online-casino-finder-quiz__start-over-button');
    let currentStep = 0;
    const totalSteps = steps.length;
    let isShowingResults = false;
    const setActiveStep = index => {
      steps.forEach(s => s.classList.remove('is-active'));
      if (steps[index]) {
        steps[index].classList.add('is-active');
      }
      if (window.QuizStepIndicator) {
        window.QuizStepIndicator.updateStates(index);
      }
      if (index > 0 && !isShowingResults) {
        backBtn.style.display = 'flex';
      } else {
        backBtn.style.display = 'none';
      }
      if (index > 0) {
        startOverBtn.disabled = false;
      } else {
        startOverBtn.disabled = true;
      }
    };
    const goToNextStep = () => {
      if (currentStep < totalSteps - 1) {
        currentStep++;
        setActiveStep(currentStep);
        return false;
      }
      return true;
    };
    const goToPreviousStep = () => {
      if (currentStep === 0) return;
      currentStep--;
      const radios = steps[currentStep].querySelectorAll('input[type="radio"]');
      radios.forEach(r => r.checked = false);
      setActiveStep(currentStep);
    };
    const resetToFirstStep = () => {
      currentStep = 0;
      steps.forEach(s => s.classList.remove('is-active'));
      steps[0].classList.add('is-active');
      backBtn.style.display = 'none';
      startOverBtn.disabled = true;
    };
    const setShowingResults = showing => {
      isShowingResults = showing;
    };
    const getCurrentStep = () => currentStep;
    const getTotalSteps = () => totalSteps;

    // Initialize
    setActiveStep(0);

    // Expose API
    window.QuizStepManager = {
      setActiveStep,
      goToNextStep,
      goToPreviousStep,
      resetToFirstStep,
      setShowingResults,
      getCurrentStep,
      getTotalSteps,
      isShowingResults: () => isShowingResults
    };
  });
})();

/***/ },

/***/ 857
() {

(() => {
  window.addEventListener('load', () => {
    const quiz = document.querySelector('.online-casino-finder-quiz');
    if (!quiz) return;
    const form = quiz.querySelector('.online-casino-finder-quiz__quiz-form');
    const steps = quiz.querySelectorAll('.online-casino-finder-quiz__quiz-step');
    const collectAnswers = () => {
      const data = {};
      form.querySelectorAll('input:checked').forEach(input => {
        data[input.name] = input.value;
      });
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
    form.addEventListener('change', e => {
      if (e.target.type !== 'radio') return;
      if (!window.QuizStepManager) return;
      const isLastStep = window.QuizStepManager.goToNextStep();
      if (isLastStep && window.QuizSubmission) {
        window.QuizSubmission.submit();
      }
    });

    // Expose API
    window.QuizFormHandler = {
      collectAnswers,
      resetForm,
      showForm,
      hideForm
    };
  });
})();

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/************************************************************************/
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/* harmony import */ var _modules_quiz_step_indicator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(104);
/* harmony import */ var _modules_quiz_step_indicator_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_modules_quiz_step_indicator_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _modules_quiz_step_manager_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(430);
/* harmony import */ var _modules_quiz_step_manager_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_modules_quiz_step_manager_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _modules_quiz_form_handler_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(857);
/* harmony import */ var _modules_quiz_form_handler_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_modules_quiz_form_handler_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _modules_quiz_result_renderer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(43);
/* harmony import */ var _modules_quiz_result_renderer_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_modules_quiz_result_renderer_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _modules_quiz_navigation_handler_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(45);
/* harmony import */ var _modules_quiz_navigation_handler_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_modules_quiz_navigation_handler_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _modules_quiz_quiz_submission_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(332);
/* harmony import */ var _modules_quiz_quiz_submission_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_modules_quiz_quiz_submission_js__WEBPACK_IMPORTED_MODULE_5__);






})();

/******/ })()
;