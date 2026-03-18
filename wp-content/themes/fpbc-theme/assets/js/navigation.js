/**
 * FPBC Navigation
 * Mobile hamburger menu toggle with focus trap and keyboard support.
 *
 * @package fpbc
 * @since 1.0.0
 */

( function () {
	'use strict';

	var toggle    = document.getElementById( 'nav-toggle' );
	var drawer    = document.getElementById( 'primary-navigation' );
	var overlay   = null;
	var isOpen    = false;

	if ( ! toggle || ! drawer ) {
		return;
	}

	// Create overlay element for mobile backdrop.
	overlay = document.createElement( 'div' );
	overlay.className = 'nav-overlay';
	overlay.setAttribute( 'aria-hidden', 'true' );
	document.body.appendChild( overlay );

	/**
	 * Open the mobile navigation drawer.
	 */
	function openNav() {
		isOpen = true;
		toggle.setAttribute( 'aria-expanded', 'true' );
		toggle.classList.add( 'is-active' );
		drawer.classList.add( 'is-open' );
		drawer.setAttribute( 'aria-hidden', 'false' );
		overlay.classList.add( 'is-active' );
		document.body.style.overflow = 'hidden';

		// Move focus to first link in drawer.
		var firstLink = drawer.querySelector( 'a, button' );
		if ( firstLink ) {
			setTimeout( function () {
				firstLink.focus();
			}, 100 );
		}
	}

	/**
	 * Close the mobile navigation drawer.
	 */
	function closeNav() {
		isOpen = false;
		toggle.setAttribute( 'aria-expanded', 'false' );
		toggle.classList.remove( 'is-active' );
		drawer.classList.remove( 'is-open' );
		drawer.setAttribute( 'aria-hidden', 'true' );
		overlay.classList.remove( 'is-active' );
		document.body.style.overflow = '';
		toggle.focus();
	}

	/**
	 * Toggle the nav state.
	 */
	function toggleNav() {
		if ( isOpen ) {
			closeNav();
		} else {
			openNav();
		}
	}

	// Hamburger toggle click.
	toggle.addEventListener( 'click', toggleNav );

	// Overlay click closes nav.
	overlay.addEventListener( 'click', closeNav );

	// Escape key closes nav.
	document.addEventListener( 'keydown', function ( e ) {
		if ( ( e.key === 'Escape' || e.key === 'Esc' ) && isOpen ) {
			closeNav();
		}
	} );

	/**
	 * Focus trap within the drawer when open.
	 */
	drawer.addEventListener( 'keydown', function ( e ) {
		if ( e.key !== 'Tab' || ! isOpen ) {
			return;
		}

		var focusable = drawer.querySelectorAll(
			'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
		);
		var focusArray  = Array.prototype.slice.call( focusable );
		var firstEl     = focusArray[0];
		var lastEl      = focusArray[ focusArray.length - 1 ];

		if ( e.shiftKey ) {
			if ( document.activeElement === firstEl ) {
				e.preventDefault();
				lastEl.focus();
			}
		} else {
			if ( document.activeElement === lastEl ) {
				e.preventDefault();
				firstEl.focus();
			}
		}
	} );

	// Close nav on window resize if above mobile breakpoint.
	window.addEventListener( 'resize', function () {
		if ( window.innerWidth > 900 && isOpen ) {
			closeNav();
		}
	} );

} )();
