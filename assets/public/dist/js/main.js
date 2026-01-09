/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ 82
() {

(() => {
  window.addEventListener('load', () => {
    const ratingContainers = document.querySelectorAll('.casino-rating-interactive');
    ratingContainers.forEach(container => {
      let hoveredRating = 0;
      container.addEventListener('mousemove', e => {
        const star = e.target.closest('.casino-rating-star');
        if (!star) return;
        const starValue = parseInt(star.dataset.value);
        const rect = star.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const isLeftHalf = mouseX < rect.width / 2;
        hoveredRating = isLeftHalf ? starValue - 0.5 : starValue;
        if (window.CasinoRatingDisplay) {
          window.CasinoRatingDisplay.renderStars(container, hoveredRating, true);
        }
      });
      container.addEventListener('mouseleave', () => {
        const currentRating = parseFloat(container.dataset.currentRating || 0);
        if (window.CasinoRatingDisplay) {
          window.CasinoRatingDisplay.renderStars(container, currentRating, true);
        }
      });
      container.addEventListener('click', e => {
        const star = e.target.closest('.casino-rating-star');
        if (star && hoveredRating > 0) {
          if (window.CasinoRatingSubmission) {
            window.CasinoRatingSubmission.submit(container, hoveredRating);
          }
        }
      });
    });
  });
})();

/***/ },

/***/ 236
() {

(() => {
  window.addEventListener('load', () => {
    const submit = (container, rating) => {
      const postId = container.dataset.postId;
      const nonce = container.dataset.nonce;
      if (!postId || !nonce) {
        console.error('Missing post ID or nonce');
        return;
      }
      if (typeof wpRadoCasinoRating === 'undefined') {
        console.error('wpRadoCasinoRating is not defined');
        return;
      }
      const data = new FormData();
      data.append('action', 'wp_rado_casino_submit_rating');
      data.append('post_id', postId);
      data.append('rating', rating);
      data.append('nonce', nonce);
      container.classList.add('is-submitting');
      fetch(wpRadoCasinoRating.ajaxUrl, {
        method: 'POST',
        credentials: 'same-origin',
        body: data
      }).then(res => {
        if (!res.ok) {
          throw new Error(`Network response was not ok: ${res.status} ${res.statusText}`);
        }
        return res.json();
      }).then(res => {
        container.classList.remove('is-submitting');
        if (res.success) {
          container.dataset.currentRating = rating;
          container.classList.remove('casino-rating-interactive');
          container.classList.add('casino-rating-readonly');
          if (window.CasinoRatingDisplay) {
            window.CasinoRatingDisplay.renderStars(container, rating, false);
          }
          updateAverageDisplay(container, res.data.average, res.data.count);
          showSuccessMessage(container);
        } else {
          alert(res.data.message || 'Failed to submit rating');
          const currentRating = parseFloat(container.dataset.currentRating || 0);
          if (window.CasinoRatingDisplay) {
            window.CasinoRatingDisplay.renderStars(container, currentRating, true);
          }
        }
      }).catch(err => {
        container.classList.remove('is-submitting');
        console.error('Rating submission error:', err);
        alert('An error occurred. Please try again.');
        const currentRating = parseFloat(container.dataset.currentRating || 0);
        if (window.CasinoRatingDisplay) {
          window.CasinoRatingDisplay.renderStars(container, currentRating, true);
        }
      });
    };
    const updateAverageDisplay = (container, average, count) => {
      const wrapper = container.closest('.casino-rating-wrapper');
      if (!wrapper) return;
      const avgDisplay = wrapper.querySelector('.casino-rating-average');
      const countDisplay = wrapper.querySelector('.casino-rating-count');
      if (avgDisplay) {
        avgDisplay.textContent = average.toFixed(1);
      }
      if (countDisplay) {
        const ratingText = count === 1 ? 'rating' : 'ratings';
        countDisplay.textContent = `(${count} ${ratingText})`;
      }
    };
    const showSuccessMessage = container => {
      const wrapper = container.closest('.casino-rating-wrapper');
      if (!wrapper) return;
      const existingNotice = wrapper.querySelector('.casino-rating-notice');
      if (existingNotice) return;
      const notice = document.createElement('p');
      notice.className = 'casino-rating-notice';
      notice.textContent = 'Thank you for rating!';
      wrapper.appendChild(notice);
    };
    window.CasinoRatingSubmission = {
      submit
    };
  });
})();

/***/ },

/***/ 360
() {

(() => {
  window.addEventListener('load', () => {
    const renderStars = (container, rating, interactive = false) => {
      const fullStars = Math.floor(rating);
      const hasHalfStar = rating % 1 >= 0.5;
      container.innerHTML = '';
      for (let i = 1; i <= 5; i++) {
        const star = document.createElement('span');
        star.className = 'casino-rating-star';
        star.dataset.value = i;
        if (i <= fullStars) {
          star.classList.add('is-full');
        } else if (i === fullStars + 1 && hasHalfStar) {
          star.classList.add('is-half');
        } else {
          star.classList.add('is-empty');
        }
        if (interactive) {
          star.classList.add('is-interactive');
        }
        star.innerHTML = '★';
        container.appendChild(star);
      }
    };
    const initializeRatings = () => {
      document.querySelectorAll('.casino-rating-container').forEach(container => {
        const currentRating = parseFloat(container.dataset.currentRating || 0);
        const isInteractive = container.classList.contains('casino-rating-interactive');
        renderStars(container, currentRating, isInteractive);
      });
    };
    initializeRatings();
    window.CasinoRatingDisplay = {
      renderStars,
      initializeRatings
    };
  });
})();

/***/ },

/***/ 383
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
/* harmony import */ var _modules_rating_rating_display_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(360);
/* harmony import */ var _modules_rating_rating_display_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_modules_rating_rating_display_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _modules_rating_rating_interaction_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(82);
/* harmony import */ var _modules_rating_rating_interaction_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_modules_rating_rating_interaction_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _modules_rating_rating_submission_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(236);
/* harmony import */ var _modules_rating_rating_submission_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_modules_rating_rating_submission_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _modules_quiz_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(383);
/* harmony import */ var _modules_quiz_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_modules_quiz_js__WEBPACK_IMPORTED_MODULE_3__);




})();

/******/ })()
;