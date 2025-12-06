import { useBlockProps } from '@wordpress/block-editor';

export default function save({attributes}) {
	// Get and store attributes
	const { showStartingYear, fallbackCurrentYear, startingYear} = attributes;

	if( ! fallbackCurrentYear ){
		return null;
	}

	let displayDate;

	if ( showStartingYear && startingYear ) {
			displayDate = startingYear + ' – ' + fallbackCurrentYear;
	} else {
			displayDate = fallbackCurrentYear;
	}

    return (
        <p { ...useBlockProps.save() }>&copy; { displayDate } </p>
    );
}