/**
 * FPBC Accordion
 * FAQ accordion with smooth height animation and keyboard support.
 *
 * @package fpbc
 * @since 1.0.0
 */

( function () {
	'use strict';

	var triggers = document.querySelectorAll( '.accordion-trigger' );

	if ( ! triggers.length ) {
		return;
	}

	/**
	 * Get the panel associated with a trigger button.
	 *
	 * @param {HTMLElement} trigger
	 * @return {HTMLElement|null}
	 */
	function getPanel( trigger ) {
		var panelId = trigger.getAttribute( 'aria-controls' );
		return panelId ? document.getElementById( panelId ) : null;
	}

	/**
	 * Open a single accordion panel.
	 *
	 * @param {HTMLElement} trigger
	 */
	function openPanel( trigger ) {
		var panel = getPanel( trigger );
		if ( ! panel ) {
			return;
		}

		trigger.setAttribute( 'aria-expanded', 'true' );
		panel.removeAttribute( 'hidden' );
		panel.classList.add( 'is-open' );

		// Set explicit height for smooth animation.
		panel.style.maxHeight = panel.scrollHeight + 'px';
	}

	/**
	 * Close a single accordion panel.
	 *
	 * @param {HTMLElement} trigger
	 */
	function closePanel( trigger ) {
		var panel = getPanel( trigger );
		if ( ! panel ) {
			return;
		}

		trigger.setAttribute( 'aria-expanded', 'false' );
		panel.style.maxHeight = '0';
		panel.classList.remove( 'is-open' );

		// Re-add hidden attribute after transition.
		panel.addEventListener(
			'transitionend',
			function handler() {
				if ( trigger.getAttribute( 'aria-expanded' ) === 'false' ) {
					panel.setAttribute( 'hidden', '' );
				}
				panel.removeEventListener( 'transitionend', handler );
			}
		);
	}

	/**
	 * Toggle a panel open or closed.
	 *
	 * @param {HTMLElement} trigger
	 */
	function togglePanel( trigger ) {
		var isExpanded = trigger.getAttribute( 'aria-expanded' ) === 'true';

		if ( isExpanded ) {
			closePanel( trigger );
		} else {
			openPanel( trigger );
		}
	}

	// Initialise all panels as closed.
	Array.prototype.forEach.call( triggers, function ( trigger ) {
		var panel = getPanel( trigger );
		if ( panel ) {
			trigger.setAttribute( 'aria-expanded', 'false' );
			panel.setAttribute( 'hidden', '' );
			panel.style.maxHeight = '0';
		}

		trigger.addEventListener( 'click', function () {
			togglePanel( trigger );
		} );

		// Keyboard support: Enter and Space already trigger click on buttons.
		// Arrow key navigation between accordion items.
		trigger.addEventListener( 'keydown', function ( e ) {
			var items   = Array.prototype.slice.call( triggers );
			var index   = items.indexOf( trigger );

			if ( e.key === 'ArrowDown' ) {
				e.preventDefault();
				var next = items[ index + 1 ];
				if ( next ) { next.focus(); }
			}

			if ( e.key === 'ArrowUp' ) {
				e.preventDefault();
				var prev = items[ index - 1 ];
				if ( prev ) { prev.focus(); }
			}

			if ( e.key === 'Home' ) {
				e.preventDefault();
				items[0].focus();
			}

			if ( e.key === 'End' ) {
				e.preventDefault();
				items[ items.length - 1 ].focus();
			}
		} );
	} );

} )();
