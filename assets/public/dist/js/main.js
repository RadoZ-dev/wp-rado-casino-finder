/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./assets/public/src/js/modules/quiz.js"
/*!**********************************************!*\
  !*** ./assets/public/src/js/modules/quiz.js ***!
  \**********************************************/
() {

(() => {
  window.addEventListener('load', () => {
    const quiz = document.querySelector('.online-casino-finder-quiz');
    if (!quiz) return;
    const steps = quiz.querySelectorAll('.online-casino-finder-quiz__quiz-step');
    const indicators = quiz.querySelectorAll('.online-casino-finder-quiz__step-indicator-item');
    const backBtn = quiz.querySelector('.online-casino-finder-quiz__back-button');
    const startOverBtn = quiz.querySelector('.online-casino-finder-quiz__start-over-button');
    const form = quiz.querySelector('.online-casino-finder-quiz__quiz-form');
    const resultDiv = quiz.querySelector('.online-casino-finder-quiz__result');
    let currentStep = 0;
    const totalSteps = steps.length;
    let originalLastStepHTML = steps[steps.length - 1].innerHTML;
    let originalResultHTML = resultDiv.innerHTML;
    let isShowingResults = false;
    indicators.forEach((indicator, index) => {
      if (index < indicators.length - 1) {
        const lineDiv = document.createElement('div');
        lineDiv.className = 'online-casino-finder-quiz__step-indicator-connecting-line';
        indicator.prepend(lineDiv);
      }
    });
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
    positionConnectingLines();
    window.addEventListener('resize', positionConnectingLines);
    const setActiveStep = index => {
      steps.forEach(s => s.classList.remove('is-active'));
      indicators.forEach((i, idx) => {
        i.classList.remove('is-active', 'is-completed');
        if (idx < index) {
          i.classList.add('is-completed');
        }
      });
      if (steps[index]) {
        steps[index].classList.add('is-active');
      }
      if (indicators[index]) {
        indicators[index].classList.add('is-active');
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
    const collectAnswers = () => {
      const data = {};
      form.querySelectorAll('input:checked').forEach(input => {
        data[input.name] = input.value;
      });
      return data;
    };
    form.addEventListener('change', e => {
      if (e.target.type !== 'radio') return;
      if (currentStep < totalSteps - 1) {
        currentStep++;
        setActiveStep(currentStep);
      } else {
        submitQuiz();
      }
    });
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        if (currentStep === 0) return;
        if (isShowingResults) {
          const lastStep = steps[steps.length - 1];
          lastStep.innerHTML = originalLastStepHTML;
          resultDiv.innerHTML = originalResultHTML;
          isShowingResults = false;
          form.style.display = 'block';
          resultDiv.style.display = 'none';
          setActiveStep(currentStep);
          return;
        }
        currentStep--;
        const radios = steps[currentStep].querySelectorAll('input[type="radio"]');
        radios.forEach(r => r.checked = false);
        setActiveStep(currentStep);
      });
    }
    if (startOverBtn) {
      startOverBtn.addEventListener('click', () => {
        const lastStep = steps[steps.length - 1];
        lastStep.innerHTML = originalLastStepHTML;
        resultDiv.innerHTML = originalResultHTML;
        isShowingResults = false;
        form.reset();
        form.style.display = 'block';
        resultDiv.style.display = 'none';
        currentStep = 0;
        steps.forEach(s => s.classList.remove('is-active'));
        indicators.forEach(i => i.classList.remove('is-active', 'is-completed'));
        steps[0].classList.add('is-active');
        indicators[0].classList.add('is-active');
        backBtn.style.display = 'none';
        startOverBtn.disabled = true;
      });
    }
    const submitQuiz = () => {
      const answers = collectAnswers();
      const data = new FormData();
      data.append('action', 'wp_rado_casino_finder_get_quiz_result');
      Object.entries(answers).forEach(([key, value]) => {
        data.append(key, value);
      });
      if (indicators.length > 0) {
        indicators.forEach((i, idx) => {
          i.classList.remove('is-active');
          if (idx < indicators.length - 1) {
            i.classList.add('is-completed');
          }
        });
        indicators[indicators.length - 1].classList.add('is-active');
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
        if (res.success && res.data && res.data.casino) {
          const casino = res.data.casino;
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
          form.style.display = 'none';
          resultDiv.style.display = 'flex';
        } else if (res.data && res.data.message) {
          form.style.display = 'none';
          resultDiv.innerHTML = '<p style="text-align: center; padding: 2em;">' + res.data.message + '</p>';
          resultDiv.style.display = 'block';
        } else {
          form.style.display = 'none';
          resultDiv.innerHTML = '<p style="text-align: center; padding: 2em;">An error occurred. Please try again.</p>';
          resultDiv.style.display = 'block';
        }
        isShowingResults = true;
        setActiveStep(indicators.length - 1);
      }).catch(error => {
        console.error('Quiz submission error:', error);
      });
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
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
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
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!**************************************!*\
  !*** ./assets/public/src/js/main.js ***!
  \**************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _modules_quiz_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./modules/quiz.js */ "./assets/public/src/js/modules/quiz.js");
/* harmony import */ var _modules_quiz_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_modules_quiz_js__WEBPACK_IMPORTED_MODULE_0__);

})();

/******/ })()
;
//# sourceMappingURL=main.js.map