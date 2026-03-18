/**
 * FPBC Main JavaScript
 * Smooth scroll, sticky header, and Intersection Observer animations.
 *
 * @package fpbc
 * @since 1.0.0
 */

( function () {
	'use strict';

	// ─── Smooth Scroll ───────────────────────────────────────────
	document.addEventListener( 'click', function ( e ) {
		var target = e.target.closest( 'a[href^="#"]' );
		if ( ! target ) {
			return;
		}

		var hash = target.getAttribute( 'href' );
		if ( hash === '#' || hash === '#0' ) {
			return;
		}

		var destination = document.querySelector( hash );
		if ( ! destination ) {
			return;
		}

		e.preventDefault();

		var headerHeight = document.getElementById( 'site-header' )
			? document.getElementById( 'site-header' ).offsetHeight
			: 73;

		var top = destination.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

		window.scrollTo( {
			top: top,
			behavior: 'smooth',
		} );

		// Update URL hash without jumping.
		if ( history.pushState ) {
			history.pushState( null, null, hash );
		}
	} );

	// ─── Sticky Header ───────────────────────────────────────────
	var header      = document.getElementById( 'site-header' );
	var scrolledClass = 'is-scrolled';

	if ( header ) {
		function handleScroll() {
			if ( window.scrollY > 60 ) {
				header.classList.add( scrolledClass );
			} else {
				header.classList.remove( scrolledClass );
			}
		}

		window.addEventListener( 'scroll', handleScroll, { passive: true } );
		handleScroll(); // Run on load in case page is scrolled.
	}

	// ─── Intersection Observer: Fade-In Animations ────────────────
	var animateEls = document.querySelectorAll( '.animate-in' );

	if ( animateEls.length && 'IntersectionObserver' in window ) {
		var observerOptions = {
			root:       null,
			rootMargin: '0px 0px -60px 0px',
			threshold:  0.1,
		};

		var observer = new IntersectionObserver( function ( entries ) {
			entries.forEach( function ( entry ) {
				if ( entry.isIntersecting ) {
					entry.target.classList.add( 'is-visible' );
					observer.unobserve( entry.target );
				}
			} );
		}, observerOptions );

		Array.prototype.forEach.call( animateEls, function ( el, index ) {
			// Stagger delay for grid items.
			el.style.transitionDelay = ( index % 4 ) * 80 + 'ms';
			observer.observe( el );
		} );
	} else {
		// Fallback: show all elements immediately if IntersectionObserver not supported.
		Array.prototype.forEach.call( animateEls, function ( el ) {
			el.classList.add( 'is-visible' );
		} );
	}

	// ─── Set no-js class removal (JS is active) ───────────────────
	document.documentElement.classList.remove( 'no-js' );
	document.documentElement.classList.add( 'js' );

} )();
