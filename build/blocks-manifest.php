<?php
// This file is generated. Do not modify it manually.
return array(
	'copyright-block-ali' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/copyright-block-ali',
		'version' => '0.1.0',
		'title' => 'Copyright Block Ali',
		'category' => 'widgets',
		'description' => 'Displays your site\'s copyright date.',
		'example' => array(
			
		),
		'attributes' => array(
			'fallbackCurrentYear' => array(
				'type' => 'string'
			),
			'startingYear' => array(
				'type' => 'string'
			),
			'showStartingYear' => array(
				'type' => 'boolean'
			)
		),
		'supports' => array(
			'color' => array(
				'background' => true,
				'text' => true
			),
			'html' => false,
			'typography' => array(
				'fontSize' => true,
				'textAlign' => true
			),
			'visibility' => false
		),
		'textdomain' => 'copyright-block-ali',
		'editorScript' => 'file:./index.js',
		'render' => 'file:./render.php'
	)
);
