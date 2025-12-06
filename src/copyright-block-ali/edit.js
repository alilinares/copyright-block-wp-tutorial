/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, TextControl, ToggleControl } from '@wordpress/components';
import { useEffect } from 'react';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */

// console.log(attributes); // view all given attrs

export default function Edit( {attributes, setAttributes} ) {
	// Get the current year
	const currentYear = new Date().getFullYear().toString();
	// Get and store attributes
	const { showStartingYear, startingYear, fallbackCurrentYear } = attributes;

	// When the block loads, set the fallbackCurrentYear attribute to the
	// current year if it's not already set.
	useEffect( () => {
		if ( currentYear !== fallbackCurrentYear ) {
			setAttributes( { fallbackCurrentYear: currentYear } );
		}
	}, [ currentYear, fallbackCurrentYear, setAttributes ] );
	

	let displayDate;
	if ( showStartingYear && startingYear ) {
			displayDate = startingYear + ' – ' + currentYear;
	} else {
			displayDate = currentYear;
	}

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Settings','copyright-date-block' ) }>
					<ToggleControl
						label={ ( 'Show starting year', 'copyright-date-block' ) }
					  checked={ !! showStartingYear }
					  onChange={ ( ) =>
						 setAttributes( {
							 showStartingYear: ! showStartingYear
						 } )
					  }
					 />
					{ showStartingYear && (
						<TextControl
						   __nextHasNoMarginBottom
               __next40pxDefaultSize
							label={ __( 'Starting Year', 'copyright-date-block' ) }
							value={ startingYear || '' }
							onChange={ ( value ) =>
								setAttributes( { startingYear: value } )
							}
						/>
					) }
				</PanelBody>
			</InspectorControls>
			<p { ...useBlockProps() }>&copy; {displayDate}</p>
		</>
	);
}
