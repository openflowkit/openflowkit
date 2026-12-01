/* eslint-disable */
// draw.io 32.6.10 (https://github.com/jgraph/drawio), Copyright JGraph Ltd, Apache License 2.0 (LICENSE beside this file).
// The core of its shape code, unchanged, joined by scripts/vendor-drawio-shapes.mjs. Regenerate, never edit.
export function run(scope) {
  var { window, document, navigator, mxClient, mxLog, mxEvent, mxCellRenderer, Graph, mxConnectionConstraint, mxGraphView,
    mxCellState, mxEdgeHandler, mxVertexHandler, Element, Node, GRAPH_IMAGE_PATH, Editor, Math } = scope;
// ---- mxgraph/src/util/mxConstants.js
/**
 * Copyright (c) 2006-2026, JGraph Holdings Ltd
 * Copyright (c) 2006-2026, draw.io AG
 */
 var mxConstants =
 {
	/**
	 * Class: mxConstants
	 * 
	 * Defines various global constants.
	 * 
	 * Variable: DEFAULT_HOTSPOT
	 * 
	 * Defines the portion of the cell which is to be used as a connectable
	 * region. Default is 0.3. Possible values are 0 < x <= 1. 
	 */
	DEFAULT_HOTSPOT: 0.3,

	/**
	 * Variable: MIN_HOTSPOT_SIZE
	 * 
	 * Defines the minimum size in pixels of the portion of the cell which is
	 * to be used as a connectable region. Default is 8.
	 */
	MIN_HOTSPOT_SIZE: 8,

	/**
	 * Variable: MAX_HOTSPOT_SIZE
	 * 
	 * Defines the maximum size in pixels of the portion of the cell which is
	 * to be used as a connectable region. Use 0 for no maximum. Default is 0.
	 */
	MAX_HOTSPOT_SIZE: 0,

	/**
	 * Variable: RENDERING_HINT_EXACT
	 * 
	 * Defines the exact rendering hint.
	 */
	RENDERING_HINT_EXACT: 'exact',

	/**
	 * Variable: RENDERING_HINT_FASTER
	 * 
	 * Defines the faster rendering hint.
	 */
	RENDERING_HINT_FASTER: 'faster',

	/**
	 * Variable: RENDERING_HINT_FASTEST
	 * 
	 * Defines the fastest rendering hint.
	 */
	RENDERING_HINT_FASTEST: 'fastest',

	/**
	 * Variable: DIALECT_SVG
	 * 
	 * Defines the SVG display dialect name.
	 */
	DIALECT_SVG: 'svg',

	/**
	 * Variable: DIALECT_MIXEDHTML
	 * 
	 * Defines the mixed HTML display dialect name.
	 */
	DIALECT_MIXEDHTML: 'mixedHtml',

	/**
	 * Variable: DIALECT_PREFERHTML
	 * 
	 * Defines the preferred HTML display dialect name.
	 */
	DIALECT_PREFERHTML: 'preferHtml',

	/**
	 * Variable: DIALECT_STRICTHTML
	 * 
	 * Defines the strict HTML display dialect.
	 */
	DIALECT_STRICTHTML: 'strictHtml',

	/**
	 * Variable: NS_SVG
	 * 
	 * Defines the SVG namespace.
	 */
	NS_SVG: 'http://www.w3.org/2000/svg',

	/**
	 * Variable: NS_XHTML
	 * 
	 * Defines the XHTML namespace.
	 */
	NS_XHTML: 'http://www.w3.org/1999/xhtml',

	/**
	 * Variable: NS_XLINK
	 * 
	 * Defines the XLink namespace.
	 */
	NS_XLINK: 'http://www.w3.org/1999/xlink',

	/**
	 * Variable: SHADOWCOLOR
	 * 
	 * Defines the color to be used to draw shadows in shapes and windows.
	 * Default is #808080.
	 */
	SHADOWCOLOR: '#808080',

	/**
	 * Variable: VML_SHADOWCOLOR
	 * 
	 * Used for shadow color in filters where transparency is not supported
	 * (Microsoft Internet Explorer). Default is #808080.
	 */
	VML_SHADOWCOLOR: '#808080',

	/**
	 * Variable: SHADOW_OFFSET_X
	 * 
	 * Specifies the x-offset of the shadow. Default is 2.
	 */
	SHADOW_OFFSET_X: 2,

	/**
	 * Variable: SHADOW_OFFSET_Y
	 * 
	 * Specifies the y-offset of the shadow. Default is 3.
	 */
	SHADOW_OFFSET_Y: 3,
	
	/**
	 * Variable: SHADOW_BLUR
	 * 
	 * Specifies the blur of the shadow. Default is 2.
	 */
	SHADOW_BLUR: 2,
	
	/**
	 * Variable: SHADOW_OPACITY
	 * 
	 * Defines the opacity for shadows. Default is 1.
	 */
	SHADOW_OPACITY: 1,
 
	/**
	 * Variable: NODETYPE_ELEMENT
	 * 
	 * DOM node of type ELEMENT.
	 */
	NODETYPE_ELEMENT: 1,

	/**
	 * Variable: NODETYPE_ATTRIBUTE
	 * 
	 * DOM node of type ATTRIBUTE.
	 */
	NODETYPE_ATTRIBUTE: 2,

	/**
	 * Variable: NODETYPE_TEXT
	 * 
	 * DOM node of type TEXT.
	 */
	NODETYPE_TEXT: 3,

	/**
	 * Variable: NODETYPE_CDATA
	 * 
	 * DOM node of type CDATA.
	 */
	NODETYPE_CDATA: 4,
	
	/**
	 * Variable: NODETYPE_ENTITY_REFERENCE
	 * 
	 * DOM node of type ENTITY_REFERENCE.
	 */
	NODETYPE_ENTITY_REFERENCE: 5,

	/**
	 * Variable: NODETYPE_ENTITY
	 * 
	 * DOM node of type ENTITY.
	 */
	NODETYPE_ENTITY: 6,

	/**
	 * Variable: NODETYPE_PROCESSING_INSTRUCTION
	 * 
	 * DOM node of type PROCESSING_INSTRUCTION.
	 */
	NODETYPE_PROCESSING_INSTRUCTION: 7,

	/**
	 * Variable: NODETYPE_COMMENT
	 * 
	 * DOM node of type COMMENT.
	 */
	NODETYPE_COMMENT: 8,
		
	/**
	 * Variable: NODETYPE_DOCUMENT
	 * 
	 * DOM node of type DOCUMENT.
	 */
	NODETYPE_DOCUMENT: 9,

	/**
	 * Variable: NODETYPE_DOCUMENTTYPE
	 * 
	 * DOM node of type DOCUMENTTYPE.
	 */
	NODETYPE_DOCUMENTTYPE: 10,

	/**
	 * Variable: NODETYPE_DOCUMENT_FRAGMENT
	 * 
	 * DOM node of type DOCUMENT_FRAGMENT.
	 */
	NODETYPE_DOCUMENT_FRAGMENT: 11,

	/**
	 * Variable: NODETYPE_NOTATION
	 * 
	 * DOM node of type NOTATION.
	 */
	NODETYPE_NOTATION: 12,
	
	/**
	 * Variable: TOOLTIP_VERTICAL_OFFSET
	 * 
	 * Defines the vertical offset for the tooltip.
	 * Default is 16.
	 */
	TOOLTIP_VERTICAL_OFFSET: 16,

	/**
	 * Variable: DEFAULT_VALID_COLOR
	 * 
	 * Specifies the default valid color. Default is #0000FF.
	 */
	DEFAULT_VALID_COLOR: '#00FF00',

	/**
	 * Variable: DEFAULT_INVALID_COLOR
	 * 
	 * Specifies the default invalid color. Default is #FF0000.
	 */
	DEFAULT_INVALID_COLOR: '#FF0000',

	/**
	 * Variable: OUTLINE_HIGHLIGHT_COLOR
	 * 
	 * Specifies the default highlight color for shape outlines.
	 * Default is #0000FF. This is used in <mxEdgeHandler>.
	 */
	OUTLINE_HIGHLIGHT_COLOR: '#00FF00',

	/**
	 * Variable: OUTLINE_HIGHLIGHT_COLOR
	 * 
	 * Defines the strokewidth to be used for shape outlines.
	 * Default is 5. This is used in <mxEdgeHandler>.
	 */
	OUTLINE_HIGHLIGHT_STROKEWIDTH: 5,

	/**
	 * Variable: HIGHLIGHT_STROKEWIDTH
	 * 
	 * Defines the strokewidth to be used for the highlights.
	 * Default is 3.
	 */
	HIGHLIGHT_STROKEWIDTH: 3,

	/**
	 * Variable: CONSTRAINT_HIGHLIGHT_SIZE
	 * 
	 * Size of the constraint highlight (in px). Default is 2.
	 */
	HIGHLIGHT_SIZE: 2,
	
	/**
	 * Variable: HIGHLIGHT_OPACITY
	 * 
	 * Opacity (in %) used for the highlights (including outline).
	 * Default is 100.
	 */
	HIGHLIGHT_OPACITY: 100,
	
	/**
	 * Variable: CURSOR_MOVABLE_VERTEX
	 * 
	 * Defines the cursor for a movable vertex. Default is 'move'.
	 */
	CURSOR_MOVABLE_VERTEX: 'move',
	
	/**
	 * Variable: CURSOR_MOVABLE_EDGE
	 * 
	 * Defines the cursor for a movable edge. Default is 'move'.
	 */
	CURSOR_MOVABLE_EDGE: 'move',
	
	/**
	 * Variable: CURSOR_LABEL_HANDLE
	 * 
	 * Defines the cursor for a movable label. Default is 'default'.
	 */
	CURSOR_LABEL_HANDLE: 'default',
	
	/**
	 * Variable: CURSOR_TERMINAL_HANDLE
	 * 
	 * Defines the cursor for a terminal handle. Default is 'pointer'.
	 */
	CURSOR_TERMINAL_HANDLE: 'pointer',
	
	/**
	 * Variable: CURSOR_BEND_HANDLE
	 * 
	 * Defines the cursor for a movable bend. Default is 'crosshair'.
	 */
	CURSOR_BEND_HANDLE: 'crosshair',

	/**
	 * Variable: CURSOR_VIRTUAL_BEND_HANDLE
	 * 
	 * Defines the cursor for a movable bend. Default is 'crosshair'.
	 */
	CURSOR_VIRTUAL_BEND_HANDLE: 'crosshair',
	
	/**
	 * Variable: CURSOR_CONNECT
	 * 
	 * Defines the cursor for a connectable state. Default is 'pointer'.
	 */
	CURSOR_CONNECT: 'pointer',

	/**
	 * Variable: HIGHLIGHT_COLOR
	 * 
	 * Defines the color to be used for the cell highlighting.
	 * Use 'none' for no color. Default is #00FF00.
	 */
	HIGHLIGHT_COLOR: '#00FF00',

	/**
	 * Variable: TARGET_HIGHLIGHT_COLOR
	 * 
	 * Defines the color to be used for highlighting a target cell for a new
	 * or changed connection. Note that this may be either a source or
	 * target terminal in the graph. Use 'none' for no color.
	 * Default is #0000FF.
	 */
	CONNECT_TARGET_COLOR: '#0000FF',

	/**
	 * Variable: INVALID_CONNECT_TARGET_COLOR
	 * 
	 * Defines the color to be used for highlighting a invalid target cells
	 * for a new or changed connections. Note that this may be either a source
	 * or target terminal in the graph. Use 'none' for no color. Default is
	 * #FF0000.
	 */
	INVALID_CONNECT_TARGET_COLOR: '#FF0000',

	/**
	 * Variable: DROP_TARGET_COLOR
	 * 
	 * Defines the color to be used for the highlighting target parent cells
	 * (for drag and drop). Use 'none' for no color. Default is #0000FF.
	 */
	DROP_TARGET_COLOR: '#0000FF',

	/**
	 * Variable: VALID_COLOR
	 * 
	 * Defines the color to be used for the coloring valid connection
	 * previews. Use 'none' for no color. Default is #FF0000.
	 */
	VALID_COLOR: '#00FF00',

	/**
	 * Variable: INVALID_COLOR
	 * 
	 * Defines the color to be used for the coloring invalid connection
	 * previews. Use 'none' for no color. Default is #FF0000.
	 */
	INVALID_COLOR: '#FF0000',

	/**
	 * Variable: EDGE_SELECTION_COLOR
	 * 
	 * Defines the color to be used for the selection border of edges. Use
	 * 'none' for no color. Default is #00FF00.
	 */
	EDGE_SELECTION_COLOR: '#00FF00',

	/**
	 * Variable: VERTEX_SELECTION_COLOR
	 * 
	 * Defines the color to be used for the selection border of vertices. Use
	 * 'none' for no color. Default is #00FF00.
	 */
	VERTEX_SELECTION_COLOR: '#00FF00',

	/**
	 * Variable: VERTEX_SELECTION_STROKEWIDTH
	 * 
	 * Defines the strokewidth to be used for vertex selections.
	 * Default is 1.
	 */
	VERTEX_SELECTION_STROKEWIDTH: 1,

	/**
	 * Variable: EDGE_SELECTION_STROKEWIDTH
	 * 
	 * Defines the strokewidth to be used for edge selections.
	 * Default is 1.
	 */
	EDGE_SELECTION_STROKEWIDTH: 1,

	/**
	 * Variable: SELECTION_DASHED
	 * 
	 * Defines the dashed state to be used for the vertex selection
	 * border. Default is true.
	 */
	VERTEX_SELECTION_DASHED: true,

	/**
	 * Variable: SELECTION_DASHED
	 * 
	 * Defines the dashed state to be used for the edge selection
	 * border. Default is true.
	 */
	EDGE_SELECTION_DASHED: true,

	/**
	 * Variable: GUIDE_COLOR
	 * 
	 * Defines the color to be used for the guidelines in mxGraphHandler.
	 * Default is #FF0000.
	 */
	GUIDE_COLOR: '#FF0000',

	/**
	 * Variable: GUIDE_STROKEWIDTH
	 * 
	 * Defines the strokewidth to be used for the guidelines in mxGraphHandler.
	 * Default is 1.
	 */
	GUIDE_STROKEWIDTH: 1,

	/**
	 * Variable: OUTLINE_COLOR
	 * 
	 * Defines the color to be used for the outline rectangle
	 * border.  Use 'none' for no color. Default is #0099FF.
	 */
	OUTLINE_COLOR: '#0099FF',

	/**
	 * Variable: OUTLINE_STROKEWIDTH
	 * 
	 * Defines the strokewidth to be used for the outline rectangle
	 * stroke width. Default is 3.
	 */
	OUTLINE_STROKEWIDTH: 3,

	/**
	 * Variable: HANDLE_SIZE
	 * 
	 * Defines the default size for handles. Default is 6.
	 */
	HANDLE_SIZE: 6,

	/**
	 * Variable: LABEL_HANDLE_SIZE
	 * 
	 * Defines the default size for label handles. Default is 4.
	 */
	LABEL_HANDLE_SIZE: 4,

	/**
	 * Variable: HANDLE_FILLCOLOR
	 * 
	 * Defines the color to be used for the handle fill color. Use 'none' for
	 * no color. Default is #00FF00 (green).
	 */
	HANDLE_FILLCOLOR: '#00FF00',

	/**
	 * Variable: HANDLE_STROKECOLOR
	 * 
	 * Defines the color to be used for the handle stroke color. Use 'none' for
	 * no color. Default is black.
	 */
	HANDLE_STROKECOLOR: 'black',

	/**
	 * Variable: LABEL_HANDLE_FILLCOLOR
	 * 
	 * Defines the color to be used for the label handle fill color. Use 'none'
	 * for no color. Default is yellow.
	 */
	LABEL_HANDLE_FILLCOLOR: 'yellow',

	/**
	 * Variable: CONNECT_HANDLE_FILLCOLOR
	 * 
	 * Defines the color to be used for the connect handle fill color. Use
	 * 'none' for no color. Default is #0000FF (blue).
	 */
	CONNECT_HANDLE_FILLCOLOR: '#0000FF',

	/**
	 * Variable: LOCKED_HANDLE_FILLCOLOR
	 * 
	 * Defines the color to be used for the locked handle fill color. Use
	 * 'none' for no color. Default is #FF0000 (red).
	 */
	LOCKED_HANDLE_FILLCOLOR: '#FF0000',

	/**
	 * Variable: OUTLINE_HANDLE_FILLCOLOR
	 * 
	 * Defines the color to be used for the outline sizer fill color. Use
	 * 'none' for no color. Default is #00FFFF.
	 */
	OUTLINE_HANDLE_FILLCOLOR: '#00FFFF',

	/**
	 * Variable: OUTLINE_HANDLE_STROKECOLOR
	 * 
	 * Defines the color to be used for the outline sizer stroke color. Use
	 * 'none' for no color. Default is #0033FF.
	 */
	OUTLINE_HANDLE_STROKECOLOR: '#0033FF',

	/**
	 * Variable: DEFAULT_FONTFAMILY
	 * 
	 * Defines the default family for all fonts. Default is Arial,Helvetica.
	 */
	DEFAULT_FONTFAMILY: 'Arial,Helvetica',

	/**
	 * Variable: DEFAULT_FONTSIZE
	 * 
	 * Defines the default size (in px). Default is 11.
	 */
	DEFAULT_FONTSIZE: 11,

	/**
	 * Variable: DEFAULT_TEXT_DIRECTION
	 * 
	 * Defines the default value for the <STYLE_TEXT_DIRECTION> if no value is
	 * defined for it in the style. Default value is an empty string which means
	 * the default system setting is used and no direction is set.
	 */
	DEFAULT_TEXT_DIRECTION: '',

	/**
	 * Variable: LINE_HEIGHT
	 * 
	 * Defines the default line height for text labels. Default is 1.2.
	 */
	LINE_HEIGHT: 1.2,

	/**
	 * Variable: WORD_WRAP
	 * 
	 * Defines the CSS value for the word-wrap property. Default is "normal".
	 * Change this to "break-word" to allow long words to be able to be broken
	 * and wrap onto the next line.
	 */
	WORD_WRAP: 'normal',

	/**
	 * Variable: ABSOLUTE_LINE_HEIGHT
	 * 
	 * Specifies if absolute line heights should be used (px) in CSS. Default
	 * is false. Set this to true for backwards compatibility.
	 */
	ABSOLUTE_LINE_HEIGHT: false,

	/**
	 * Variable: DEFAULT_FONTSTYLE
	 * 
	 * Defines the default style for all fonts. Default is 0. This can be set
	 * to any combination of font styles as follows.
	 * 
	 * (code)
	 * mxConstants.DEFAULT_FONTSTYLE = mxConstants.FONT_BOLD | mxConstants.FONT_ITALIC;
	 * (end)
	 */
	DEFAULT_FONTSTYLE: 0,

	/**
	 * Variable: DEFAULT_STARTSIZE
	 * 
	 * Defines the default start size for swimlanes. Default is 40.
	 */
	DEFAULT_STARTSIZE: 40,

	/**
	 * Variable: DEFAULT_MARKERSIZE
	 * 
	 * Defines the default size for all markers. Default is 6.
	 */
	DEFAULT_MARKERSIZE: 6,

	/**
	 * Variable: DEFAULT_IMAGESIZE
	 * 
	 * Defines the default width and height for images used in the
	 * label shape. Default is 24.
	 */
	DEFAULT_IMAGESIZE: 24,

	/**
	 * Variable: ENTITY_SEGMENT
	 * 
	 * Defines the length of the horizontal segment of an Entity Relation.
	 * This can be overridden using <mxConstants.STYLE_SEGMENT> style.
	 * Default is 30.
	 */
	ENTITY_SEGMENT: 30,

	/**
	 * Variable: RECTANGLE_ROUNDING_FACTOR
	 * 
	 * Defines the rounding factor for rounded rectangles in percent between
	 * 0 and 1. Values should be smaller than 0.5. Default is 0.15.
	 */
	RECTANGLE_ROUNDING_FACTOR: 0.15,

	/**
	 * Variable: LINE_ARCSIZE
	 * 
	 * Defines the size of the arcs for rounded edges. Default is 20.
	 */
	LINE_ARCSIZE: 20,

	/**
	 * Variable: ARROW_SPACING
	 * 
	 * Defines the spacing between the arrow shape and its terminals. Default is 0.
	 */
	ARROW_SPACING: 0,

	/**
	 * Variable: ARROW_WIDTH
	 * 
	 * Defines the width of the arrow shape. Default is 30.
	 */
	ARROW_WIDTH: 30,

	/**
	 * Variable: ARROW_SIZE
	 * 
	 * Defines the size of the arrowhead in the arrow shape. Default is 30.
	 */
	ARROW_SIZE: 30,

	/**
	 * Variable: PAGE_FORMAT_A4_PORTRAIT
	 * 
	 * Defines the rectangle for the A4 portrait page format. The dimensions
	 * of this page format are 826x1169 pixels.
	 */
	PAGE_FORMAT_A4_PORTRAIT: new mxRectangle(0, 0, 827, 1169),

	/**
	 * Variable: PAGE_FORMAT_A4_PORTRAIT
	 * 
	 * Defines the rectangle for the A4 portrait page format. The dimensions
	 * of this page format are 826x1169 pixels.
	 */
	PAGE_FORMAT_A4_LANDSCAPE: new mxRectangle(0, 0, 1169, 827),

	/**
	 * Variable: PAGE_FORMAT_LETTER_PORTRAIT
	 * 
	 * Defines the rectangle for the Letter portrait page format. The
	 * dimensions of this page format are 850x1100 pixels.
	 */
	PAGE_FORMAT_LETTER_PORTRAIT: new mxRectangle(0, 0, 850, 1100),

	/**
	 * Variable: PAGE_FORMAT_LETTER_PORTRAIT
	 * 
	 * Defines the rectangle for the Letter portrait page format. The dimensions
	 * of this page format are 850x1100 pixels.
	 */
	PAGE_FORMAT_LETTER_LANDSCAPE: new mxRectangle(0, 0, 1100, 850),

	/**
	 * Variable: NONE
	 * 
	 * Defines the value for none. Default is "none".
	 */
	NONE: 'none',

	/**
	 * Variable: STYLE_PERIMETER
	 * 
	 * Defines the key for the perimeter style. This is a function that defines
	 * the perimeter around a particular shape. Possible values are the
	 * functions defined in <mxPerimeter>. Alternatively, the constants in this
	 * class that start with "PERIMETER_" may be used to access
	 * perimeter styles in <mxStyleRegistry>. Value is "perimeter".
	 */
	STYLE_PERIMETER: 'perimeter',
	
	/**
	 * Variable: STYLE_SOURCE_PORT
	 * 
	 * Defines the ID of the cell that should be used for computing the
	 * perimeter point of the source for an edge. This allows for graphically
	 * connecting to a cell while keeping the actual terminal of the edge.
	 * Value is "sourcePort".
	 */
	STYLE_SOURCE_PORT: 'sourcePort',
	
	/**
	 * Variable: STYLE_TARGET_PORT
	 * 
	 * Defines the ID of the cell that should be used for computing the
	 * perimeter point of the target for an edge. This allows for graphically
	 * connecting to a cell while keeping the actual terminal of the edge.
	 * Value is "targetPort".
	 */
	STYLE_TARGET_PORT: 'targetPort',

	/**
	 * Variable: STYLE_PORT_CONSTRAINT
	 * 
	 * Defines the direction(s) that edges are allowed to connect to cells in.
	 * Possible values are "DIRECTION_NORTH, DIRECTION_SOUTH, 
	 * DIRECTION_EAST" and "DIRECTION_WEST". Value is
	 * "portConstraint".
	 */
	STYLE_PORT_CONSTRAINT: 'portConstraint',

	/**
	 * Variable: STYLE_PORT_CONSTRAINT_ROTATION
	 * 
	 * Define whether port constraint directions are rotated with vertex
	 * rotation. 0 (default) causes port constraints to remain absolute, 
	 * relative to the graph, 1 causes the constraints to rotate with
	 * the vertex. Value is "portConstraintRotation".
	 */
	STYLE_PORT_CONSTRAINT_ROTATION: 'portConstraintRotation',

	/**
	 * Variable: STYLE_SOURCE_PORT_CONSTRAINT
	 * 
	 * Defines the direction(s) that edges are allowed to connect to sources in.
	 * Possible values are "DIRECTION_NORTH, DIRECTION_SOUTH, DIRECTION_EAST"
	 * and "DIRECTION_WEST". Value is "sourcePortConstraint".
	 */
	STYLE_SOURCE_PORT_CONSTRAINT: 'sourcePortConstraint',

	/**
	 * Variable: STYLE_TARGET_PORT_CONSTRAINT
	 * 
	 * Defines the direction(s) that edges are allowed to connect to targets in.
	 * Possible values are "DIRECTION_NORTH, DIRECTION_SOUTH, DIRECTION_EAST"
	 * and "DIRECTION_WEST". Value is "targetPortConstraint".
	 */
	STYLE_TARGET_PORT_CONSTRAINT: 'targetPortConstraint',

	/**
	 * Variable: STYLE_OPACITY
	 * 
	 * Defines the key for the opacity style. The type of the value is 
	 * numeric and the possible range is 0-100. Value is "opacity".
	 */
	STYLE_OPACITY: 'opacity',

	/**
	 * Variable: STYLE_OPACITY_GROUP
	 *
	 * Defines the key for applying the opacity to the shape as a whole in
	 * SVG, so that overlapping parts of the shape (eg. the stroke over the
	 * fill or a marker over its line) do not get darker. Possible values
	 * are 0 and 1. Default is 0. Value is "opacityGroup".
	 */
	STYLE_OPACITY_GROUP: 'opacityGroup',

	/**
	 * Variable: STYLE_FILL_OPACITY
	 * 
	 * Defines the key for the fill opacity style. The type of the value is 
	 * numeric and the possible range is 0-100. Value is "fillOpacity".
	 */
	STYLE_FILL_OPACITY: 'fillOpacity',


	/**
	 * Variable: STYLE_FILL_STYLE
	 *
	 * Defines the key for the fill style style.
	 */
	STYLE_FILL_STYLE: 'fillStyle',

	/**
	 * Variable: STYLE_HACHURE_GAP
	 *
	 * Defines the key for the hachure gap style. The type of the value is
	 * numeric and defines the distance between the strokes of fill
	 * patterns. -1 means automatic. Value is "hachureGap".
	 */
	STYLE_HACHURE_GAP: 'hachureGap',

	/**
	 * Variable: STYLE_HACHURE_ANGLE
	 *
	 * Defines the key for the hachure angle style. The type of the value
	 * is numeric and defines the angle of the strokes of fill patterns in
	 * degrees. Value is "hachureAngle".
	 */
	STYLE_HACHURE_ANGLE: 'hachureAngle',

	/**
	 * Variable: STYLE_FILL_WEIGHT
	 *
	 * Defines the key for the fill weight style. The type of the value is
	 * numeric and defines the stroke width of fill patterns. -1 means
	 * automatic. Value is "fillWeight".
	 */
	STYLE_FILL_WEIGHT: 'fillWeight',

	/**
	 * Variable: STYLE_STROKE_OPACITY
	 * 
	 * Defines the key for the stroke opacity style. The type of the value is 
	 * numeric and the possible range is 0-100. Value is "strokeOpacity".
	 */
	STYLE_STROKE_OPACITY: 'strokeOpacity',

	/**
	 * Variable: STYLE_TEXT_OPACITY
	 * 
	 * Defines the key for the text opacity style. The type of the value is 
	 * numeric and the possible range is 0-100. Value is "textOpacity".
	 */
	STYLE_TEXT_OPACITY: 'textOpacity',

	/**
	 * Variable: STYLE_TEXT_DIRECTION
	 * 
	 * Defines the key for the text direction style. Possible values are
	 * "TEXT_DIRECTION_DEFAULT, TEXT_DIRECTION_AUTO, TEXT_DIRECTION_LTR"
	 * and "TEXT_DIRECTION_RTL". Value is "textDirection".
	 * The default value for the style is defined in <DEFAULT_TEXT_DIRECTION>.
	 * It is used is no value is defined for this key in a given style. This is
	 * an experimental style that is currently ignored in the backends.
	 */
	STYLE_TEXT_DIRECTION: 'textDirection',

	/**
	 * Variable: STYLE_OVERFLOW
	 * 
	 * Defines the key for the overflow style. Possible values are 'visible',
	 * 'hidden', 'fill' and 'width'. The default value is 'visible'. This value
	 * specifies how overlapping vertex labels are handled. A value of
	 * 'visible' will show the complete label. A value of 'hidden' will clip
	 * the label so that it does not overlap the vertex bounds. A value of
	 * 'fill' will use the vertex bounds and a value of 'width' will use the
	 * vertex width and clip the label so that it does not overlap the vertex
	 * height. A value of 'block' will use the vertex width and no clipping.
	 * See <mxGraph.isLabelClipped>. The vertical alignment is ignored for
	 * overflow fill and for horizontal alignment, left should be used to avoid
	 * pixel offsets in Internet Explorer 11 and earlier or if foreignObjects
	 * are disabled. The label is top aligned if block is used with a center
	 * vertical alignment and a label that is larger than the vertex height.
	 * Value is "overflow".
	 */
	STYLE_OVERFLOW: 'overflow',

	/**
	 * Variable: STYLE_BLOCK_SPACING
	 *
	 * Defines the key for the blockSpacing style. Possible values are 0 and 1.
	 * The default is 0. A value of 1 will not ignore spacing if overflow block
	 * is used. * Value is "overflow".
	 */
	STYLE_BLOCK_SPACING: 'blockSpacing',

	/**
	 * Variable: STYLE_ORTHOGONAL
	 * 
	 * Defines if the connection points on either end of the edge should be
	 * computed so that the edge is vertical or horizontal if possible and
	 * if the point is not at a fixed location. Default is false. This is
	 * used in <mxGraph.isOrthogonal>, which also returns true if the edgeStyle
	 * of the edge is an elbow or entity. Value is "orthogonal".
	 */
	STYLE_ORTHOGONAL: 'orthogonal',

	/**
	 * Variable: STYLE_EXIT_X
	 * 
	 * Defines the key for the horizontal relative coordinate connection point
	 * of an edge with its source terminal. Value is "exitX".
	 */
	STYLE_EXIT_X: 'exitX',

	/**
	 * Variable: STYLE_EXIT_Y
	 * 
	 * Defines the key for the vertical relative coordinate connection point
	 * of an edge with its source terminal. Value is "exitY".
	 */
	STYLE_EXIT_Y: 'exitY',

	
	/**
	* Variable: STYLE_EXIT_DX
	* 
	* Defines the key for the horizontal offset of the connection point
	* of an edge with its source terminal. Value is "exitDx".
	*/
	STYLE_EXIT_DX: 'exitDx',

	/**
	* Variable: STYLE_EXIT_DY
	* 
	* Defines the key for the vertical offset of the connection point
	* of an edge with its source terminal. Value is "exitDy".
	*/
	STYLE_EXIT_DY: 'exitDy',
	
	/**
	 * Variable: STYLE_EXIT_PERIMETER
	 * 
	 * Defines if the perimeter should be used to find the exact entry point
	 * along the perimeter of the source. Possible values are 0 (false) and
	 * 1 (true). Default is 1 (true). Value is "exitPerimeter".
	 */
	STYLE_EXIT_PERIMETER: 'exitPerimeter',

	/**
	 * Variable: STYLE_ENTRY_X
	 * 
	 * Defines the key for the horizontal relative coordinate connection point
	 * of an edge with its target terminal. Value is "entryX".
	 */
	STYLE_ENTRY_X: 'entryX',

	/**
	 * Variable: STYLE_ENTRY_Y
	 * 
	 * Defines the key for the vertical relative coordinate connection point
	 * of an edge with its target terminal. Value is "entryY".
	 */
	STYLE_ENTRY_Y: 'entryY',

	/**
	 * Variable: STYLE_ENTRY_DX
	 * 
	* Defines the key for the horizontal offset of the connection point
	* of an edge with its target terminal. Value is "entryDx".
	*/
	STYLE_ENTRY_DX: 'entryDx',

	/**
	 * Variable: STYLE_ENTRY_DY
	 * 
	* Defines the key for the vertical offset of the connection point
	* of an edge with its target terminal. Value is "entryDy".
	*/
	STYLE_ENTRY_DY: 'entryDy',

	/**
	 * Variable: STYLE_ENTRY_PERIMETER
	 * 
	 * Defines if the perimeter should be used to find the exact entry point
	 * along the perimeter of the target. Possible values are 0 (false) and
	 * 1 (true). Default is 1 (true). Value is "entryPerimeter".
	 */
	STYLE_ENTRY_PERIMETER: 'entryPerimeter',

	/**
	 * Variable: STYLE_WHITE_SPACE
	 * 
	 * Defines the key for the white-space style. Possible values are 'nowrap'
	 * and 'wrap'. The default value is 'nowrap'. This value specifies how
	 * white-space inside a HTML vertex label should be handled. A value of
	 * 'nowrap' means the text will never wrap to the next line until a
	 * linefeed is encountered. A value of 'wrap' means text will wrap when
	 * necessary. This style is only used for HTML labels.
	 * See <mxGraph.isWrapping>. Value is "whiteSpace".
	 */
	STYLE_WHITE_SPACE: 'whiteSpace',

	/**
	 * Variable: STYLE_ROTATION
	 * 
	 * Defines the key for the rotation style. The type of the value is 
	 * numeric and the possible range is 0-360. Value is "rotation".
	 */
	STYLE_ROTATION: 'rotation',

	/**
	 * Variable: STYLE_FILLCOLOR
	 * 
	 * Defines the key for the fill color. Possible values are all HTML color
	 * names or HEX codes, as well as special keywords such as 'swimlane,
	 * 'inherit' or 'indicated' to use the color code of a related cell or the
	 * indicator shape, 'parentFillColor' or 'parentStrokeColor' to use the
	 * respective color of the parent and 'strokeColor' to use the stroke color
	 * of the cell. Value is "fillColor".
	 */
	STYLE_FILLCOLOR: 'fillColor',

	/**
	 * Variable: STYLE_POINTER_EVENTS
	 * 
	 * Specifies if pointer events should be fired on transparent backgrounds.
	 * This style is currently only supported in <mxRectangleShape>. Default
	 * is true. Value is "pointerEvents". This is typically set to
	 * false in groups where the transparent part should allow any underlying
	 * cells to be clickable.
	 */
	STYLE_POINTER_EVENTS: 'pointerEvents',

	/**
	 * Variable: STYLE_SWIMLANE_FILLCOLOR
	 * 
	 * Defines the key for the fill color of the swimlane background. Possible
	 * values are all HTML color names or HEX codes. Default is no background.
	 * Value is "swimlaneFillColor".
	 */
	STYLE_SWIMLANE_FILLCOLOR: 'swimlaneFillColor',

	/**
	 * Variable: STYLE_MARGIN
	 * 
	 * Defines the key for the margin between the ellipses in the double ellipse shape.
	 * Possible values are all positive numbers. Value is "margin".
	 */
	STYLE_MARGIN: 'margin',

	/**
	 * Variable: STYLE_GRADIENTCOLOR
	 * 
	 * Defines the key for the gradient color. Possible values are all HTML color
	 * names or HEX codes, as well as special keywords such as 'swimlane,
	 * 'inherit' or 'indicated' to use the color code of a related cell or the
	 * indicator shape, 'parentFillColor' or 'parentStrokeColor' to use the
	 * respective color of the parent and 'fillColor' or 'strokeColor' to use
	 * the respective color of the cell. This is ignored if no fill color is
	 * defined. Value is "gradientColor".
	 */
	STYLE_GRADIENTCOLOR: 'gradientColor',

	/**
	 * Variable: STYLE_GRADIENT_DIRECTION
	 * 
	 * Defines the key for the gradient direction. Possible values are
	 * <DIRECTION_EAST>, <DIRECTION_WEST>, <DIRECTION_NORTH> and
	 * <DIRECTION_SOUTH>. Default is <DIRECTION_SOUTH>. Generally, and by
	 * default in mxGraph, gradient painting is done from the value of
	 * <STYLE_FILLCOLOR> to the value of <STYLE_GRADIENTCOLOR>. Taking the
	 * example of <DIRECTION_NORTH>, this means <STYLE_FILLCOLOR> color at the 
	 * bottom of paint pattern and <STYLE_GRADIENTCOLOR> at top, with a
	 * gradient in-between. Value is "gradientDirection".
	 */
	STYLE_GRADIENT_DIRECTION: 'gradientDirection',

	/**
	 * Variable: STYLE_STROKECOLOR
	 * 
	 * Defines the key for the strokeColor style. Possible values are all HTML
	 * color names or HEX codes, as well as special keywords such as 'swimlane,
	 * 'inherit', 'indicated' to use the color code of a related cell or the
	 * indicator shape, 'parentFillColor' or 'parentStrokeColor' to use the
	 * respective color of the parent, 'fillColor' to use the fill color of the
	 * cell or 'none' for no color. Value is "strokeColor".
	 */
	STYLE_STROKECOLOR: 'strokeColor',

	/**
	 * Variable: STYLE_SEPARATORCOLOR
	 * 
	 * Defines the key for the separatorColor style. Possible values are all
	 * HTML color names or HEX codes. This style is only used for
	 * <SHAPE_SWIMLANE> shapes. Value is "separatorColor".
	 */
	STYLE_SEPARATORCOLOR: 'separatorColor',

	/**
	 * Variable: STYLE_STROKEWIDTH
	 * 
	 * Defines the key for the strokeWidth style. The type of the value is 
	 * numeric and the possible range is any non-negative value larger or equal
	 * to 1. The value defines the stroke width in pixels. Note: To hide a
	 * stroke use strokeColor none. Value is "strokeWidth".
	 */
	STYLE_STROKEWIDTH: 'strokeWidth',

	/**
	 * Variable: STYLE_ALIGN
	 * 
	 * Defines the key for the align style. Possible values are <ALIGN_LEFT>,
	 * <ALIGN_CENTER> and <ALIGN_RIGHT>. This value defines how the lines of
	 * the label are horizontally aligned. <ALIGN_LEFT> mean label text lines
	 * are aligned to left of the label bounds, <ALIGN_RIGHT> to the right of
	 * the label bounds and <ALIGN_CENTER> means the center of the text lines
	 * are aligned in the center of the label bounds. Note this value doesn't
	 * affect the positioning of the overall label bounds relative to the
	 * vertex, to move the label bounds horizontally, use
	 * <STYLE_LABEL_POSITION>. Value is "align".
	 */
	STYLE_ALIGN: 'align',

	/**
	 * Variable: STYLE_VERTICAL_ALIGN
	 * 
	 * Defines the key for the verticalAlign style. Possible values are
	 * <ALIGN_TOP>, <ALIGN_MIDDLE> and <ALIGN_BOTTOM>. This value defines how
	 * the lines of the label are vertically aligned. <ALIGN_TOP> means the
	 * topmost label text line is aligned against the top of the label bounds,
	 * <ALIGN_BOTTOM> means the bottom-most label text line is aligned against
	 * the bottom of the label bounds and <ALIGN_MIDDLE> means there is equal
	 * spacing between the topmost text label line and the top of the label
	 * bounds and the bottom-most text label line and the bottom of the label
	 * bounds. Note this value doesn't affect the positioning of the overall
	 * label bounds relative to the vertex, to move the label bounds
	 * vertically, use <STYLE_VERTICAL_LABEL_POSITION>. Value is "verticalAlign".
	 */
	STYLE_VERTICAL_ALIGN: 'verticalAlign',

	/**
	 * Variable: STYLE_LABEL_WIDTH
	 * 
	 * Defines the key for the width of the label if the label position is not
	 * center. Value is "labelWidth".
	 */
	STYLE_LABEL_WIDTH: 'labelWidth',

	/**
	 * Variable: STYLE_LABEL_POSITION
	 * 
	 * Defines the key for the horizontal label position of vertices. Possible
	 * values are <ALIGN_LEFT>, <ALIGN_CENTER> and <ALIGN_RIGHT>. Default is
	 * <ALIGN_CENTER>. The label align defines the position of the label
	 * relative to the cell. <ALIGN_LEFT> means the entire label bounds is
	 * placed completely just to the left of the vertex, <ALIGN_RIGHT> means
	 * adjust to the right and <ALIGN_CENTER> means the label bounds are
	 * vertically aligned with the bounds of the vertex. Note this value
	 * doesn't affect the positioning of label within the label bounds, to move
	 * the label horizontally within the label bounds, use <STYLE_ALIGN>.
	 * Value is "labelPosition".
	 */
	STYLE_LABEL_POSITION: 'labelPosition',

	/**
	 * Variable: STYLE_VERTICAL_LABEL_POSITION
	 * 
	 * Defines the key for the vertical label position of vertices. Possible
	 * values are <ALIGN_TOP>, <ALIGN_BOTTOM> and <ALIGN_MIDDLE>. Default is
	 * <ALIGN_MIDDLE>. The label align defines the position of the label
	 * relative to the cell. <ALIGN_TOP> means the entire label bounds is
	 * placed completely just on the top of the vertex, <ALIGN_BOTTOM> means
	 * adjust on the bottom and <ALIGN_MIDDLE> means the label bounds are
	 * horizontally aligned with the bounds of the vertex. Note this value
	 * doesn't affect the positioning of label within the label bounds, to move
	 * the label vertically within the label bounds, use
	 * <STYLE_VERTICAL_ALIGN>. Value is "verticalLabelPosition".
	 */
	STYLE_VERTICAL_LABEL_POSITION: 'verticalLabelPosition',
	
	/**
	 * Variable: STYLE_IMAGE_ASPECT
	 * 
	 * Defines the key for the image aspect style. Possible values are 0 (do
	 * not preserve aspect) or 1 (keep aspect). This is only used in
	 * <mxImageShape>. Default is 1. Value is "imageAspect".
	 */
	STYLE_IMAGE_ASPECT: 'imageAspect',

	/**
	 * Variable: STYLE_IMAGE_ALIGN
	 * 
	 * Defines the key for the align style. Possible values are <ALIGN_LEFT>,
	 * <ALIGN_CENTER> and <ALIGN_RIGHT>. The value defines how any image in the
	 * vertex label is aligned horizontally within the label bounds of a
	 * <SHAPE_LABEL> shape. Value is "imageAlign".
	 */
	STYLE_IMAGE_ALIGN: 'imageAlign',

	/**
	 * Variable: STYLE_IMAGE_VERTICAL_ALIGN
	 * 
	 * Defines the key for the verticalAlign style. Possible values are
	 * <ALIGN_TOP>, <ALIGN_MIDDLE> and <ALIGN_BOTTOM>. The value defines how
	 * any image in the vertex label is aligned vertically within the label
	 * bounds of a <SHAPE_LABEL> shape. Value is "imageVerticalAlign".
	 */
	STYLE_IMAGE_VERTICAL_ALIGN: 'imageVerticalAlign',

	/**
	 * Variable: STYLE_GLASS
	 * 
	 * Defines the key for the glass style. Possible values are 0 (disabled) and
	 * 1(enabled). The default value is 0. This is used in <mxLabel>. Value is
	 * "glass".
	 */
	STYLE_GLASS: 'glass',

	/**
	 * Variable: STYLE_IMAGE
	 * 
	 * Defines the key for the image style. Possible values are any image URL,
	 * the type of the value is String. This is the path to the image that is
	 * to be displayed within the label of a vertex. Data URLs should use the
	 * following format: data:image/png,xyz where xyz is the base64 encoded
	 * data (without the "base64"-prefix). Note that Data URLs are only
	 * supported in modern browsers. Value is "image".
	 */
	STYLE_IMAGE: 'image',

	/**
	 * Variable: STYLE_IMAGE_WIDTH
	 * 
	 * Defines the key for the imageWidth style. The type of this value is
	 * int, the value is the image width in pixels and must be greater than 0.
	 * Value is "imageWidth".
	 */
	STYLE_IMAGE_WIDTH: 'imageWidth',

	/**
	 * Variable: STYLE_IMAGE_HEIGHT
	 * 
	 * Defines the key for the imageHeight style. The type of this value is
	 * int, the value is the image height in pixels and must be greater than 0.
	 * Value is "imageHeight".
	 */
	STYLE_IMAGE_HEIGHT: 'imageHeight',

	/**
	 * Variable: STYLE_IMAGE_BACKGROUND
	 * 
	 * Defines the key for the image background color. This style is only used
	 * in <mxImageShape>. Possible values are all HTML color names or HEX
	 * codes. Value is "imageBackground".
	 */
	STYLE_IMAGE_BACKGROUND: 'imageBackground',

	/**
	 * Variable: STYLE_IMAGE_BORDER
	 * 
	 * Defines the key for the image border color. This style is only used in
	 * <mxImageShape>. Possible values are all HTML color names or HEX codes.
	 * Value is "imageBorder".
	 */
	STYLE_IMAGE_BORDER: 'imageBorder',

	/**
	 * Variable: STYLE_FLIPH
	 * 
	 * Defines the key for the horizontal image flip. This style is only used
	 * in <mxImageShape>. Possible values are 0 and 1. Default is 0. Value is
	 * "flipH".
	 */
	STYLE_FLIPH: 'flipH',

	/**
	 * Variable: STYLE_FLIPV
	 * 
	 * Defines the key for the vertical flip. Possible values are 0 and 1.
	 * Default is 0. Value is "flipV".
	 */
	STYLE_FLIPV: 'flipV',

	/**
	 * Variable: STYLE_NOLABEL
	 * 
	 * Defines the key for the noLabel style. If this is true then no label is
	 * visible for a given cell. Possible values are true or false (1 or 0).
	 * Default is false. Value is "noLabel".
	 */
	STYLE_NOLABEL: 'noLabel',

	/**
	 * Variable: STYLE_NOEDGESTYLE
	 * 
	 * Defines the key for the noEdgeStyle style. If this is true then no edge
	 * style is applied for a given edge. Possible values are true or false
	 * (1 or 0). Default is false. Value is "noEdgeStyle".
	 */
	STYLE_NOEDGESTYLE: 'noEdgeStyle',

	/**
	 * Variable: STYLE_LABEL_BACKGROUNDCOLOR
	 * 
	 * Defines the key for the label background color. Possible values are all
	 * HTML color names or HEX codes. Value is "labelBackgroundColor".
	 */
	STYLE_LABEL_BACKGROUNDCOLOR: 'labelBackgroundColor',

	/**
	 * Variable: STYLE_LABEL_BORDERCOLOR
	 * 
	 * Defines the key for the label border color. Possible values are all
	 * HTML color names or HEX codes. Value is "labelBorderColor".
	 */
	STYLE_LABEL_BORDERCOLOR: 'labelBorderColor',

	/**
	 * Variable: STYLE_LABEL_BORDER_WIDTH
	 *
	 * Defines the key for the width of the label border in pixels (see
	 * <STYLE_LABEL_BORDERCOLOR>). The border is scaled with the zoom and a
	 * width of 0 hides it. Default is 1. Value is "labelBorderWidth".
	 */
	STYLE_LABEL_BORDER_WIDTH: 'labelBorderWidth',

	/**
	 * Variable: STYLE_LABEL_PADDING
	 *
	 * Defines the key for the label padding, ie. the space between the label
	 * text and its background box as defined by <STYLE_LABEL_BACKGROUNDCOLOR>
	 * and <STYLE_LABEL_BORDERCOLOR>. The value is a CSS-style spacing
	 * shorthand of 1-4 space-separated numbers (top, right, bottom, left).
	 * For labels with a fixed-size box (fill, width and block <STYLE_OVERFLOW>
	 * values) the padding insets the text instead. Value is "labelPadding".
	 */
	STYLE_LABEL_PADDING: 'labelPadding',

	/**
	 * Variable: STYLE_INDICATOR_SHAPE
	 * 
	 * Defines the key for the indicator shape used within an <mxLabel>.
	 * Possible values are all SHAPE_* constants or the names of any new
	 * shapes. The indicatorShape has precedence over the indicatorImage.
	 * Value is "indicatorShape".
	 */
	STYLE_INDICATOR_SHAPE: 'indicatorShape',

	/**
	 * Variable: STYLE_INDICATOR_IMAGE
	 * 
	 * Defines the key for the indicator image used within an <mxLabel>.
	 * Possible values are all image URLs. The indicatorShape has
	 * precedence over the indicatorImage. Value is "indicatorImage".
	 */
	STYLE_INDICATOR_IMAGE: 'indicatorImage',

	/**
	 * Variable: STYLE_INDICATOR_COLOR
	 * 
	 * Defines the key for the indicatorColor style. Possible values are all
	 * HTML color names or HEX codes, as well as the special 'swimlane' keyword
	 * to refer to the color of the parent swimlane if one exists. Value is
	 * "indicatorColor".
	 */
	STYLE_INDICATOR_COLOR: 'indicatorColor',

	/**
	 * Variable: STYLE_INDICATOR_STROKECOLOR
	 * 
	 * Defines the key for the indicator stroke color in <mxLabel>.
	 * Possible values are all color codes. Value is "indicatorStrokeColor".
	 */
	STYLE_INDICATOR_STROKECOLOR: 'indicatorStrokeColor',

	/**
	 * Variable: STYLE_INDICATOR_GRADIENTCOLOR
	 * 
	 * Defines the key for the indicatorGradientColor style. Possible values
	 * are all HTML color names or HEX codes. This style is only supported in
	 * <SHAPE_LABEL> shapes. Value is "indicatorGradientColor".
	 */
	STYLE_INDICATOR_GRADIENTCOLOR: 'indicatorGradientColor',

	/**
	 * Variable: STYLE_INDICATOR_SPACING
	 * 
	 * The defines the key for the spacing between the label and the
	 * indicator in <mxLabel>. Possible values are in pixels. Value is
	 * "indicatorSpacing".
	 */
	STYLE_INDICATOR_SPACING: 'indicatorSpacing',

	/**
	 * Variable: STYLE_INDICATOR_WIDTH
	 * 
	 * Defines the key for the indicator width. Possible values start at 0 (in
	 * pixels). Value is "indicatorWidth".
	 */
	STYLE_INDICATOR_WIDTH: 'indicatorWidth',

	/**
	 * Variable: STYLE_INDICATOR_HEIGHT
	 * 
	 * Defines the key for the indicator height. Possible values start at 0 (in
	 * pixels). Value is "indicatorHeight".
	 */
	STYLE_INDICATOR_HEIGHT: 'indicatorHeight',

	/**
	 * Variable: STYLE_INDICATOR_DIRECTION
	 * 
	 * Defines the key for the indicatorDirection style. The direction style is
	 * used to specify the direction of certain shapes (eg. <mxTriangle>).
	 * Possible values are <DIRECTION_EAST> (default), <DIRECTION_WEST>,
	 * <DIRECTION_NORTH> and <DIRECTION_SOUTH>. Value is "indicatorDirection".
	 */
	STYLE_INDICATOR_DIRECTION: 'indicatorDirection',

	/**
	 * Variable: STYLE_SHADOW
	 * 
	 * Defines the key for the shadow style. The type of the value is Boolean.
	 * Value is "shadow".
	 */
	STYLE_SHADOW: 'shadow',
	
	/**
	 * Variable: STYLE_TEXT_SHADOW
	 * 
	 * Defines the key for the text shadow style. The type of the value is Boolean.
	 * Value is "textShadow".
	 */
	STYLE_TEXT_SHADOW: 'textShadow',
	
	/**
	 * Variable: STYLE_SHADOW_OFFSET_X
	 * 
	 * Defines the key for the shadow offset x style. The type of the value is int.
	 * Value is "shadowOffsetX".
	 */
	STYLE_SHADOW_OFFSET_X: 'shadowOffsetX',
	
	/**
	 * Variable: STYLE_SHADOW_OFFSET_Y
	 * 
	 * Defines the key for the shadow offset y style. The type of the value is int.
	 * Value is "shadowOffsetY".
	 */
	STYLE_SHADOW_OFFSET_Y: 'shadowOffsetY',
	
	/**
	 * Variable: STYLE_SHADOW_BLUR
	 * 
	 * Defines the key for the shadow blur style. The type of the value is int.
	 * Value is "shadowBlur".
	 */
	STYLE_SHADOW_BLUR: 'shadowBlur',
		
	/**
	 * Variable: STYLE_SHADOWCOLOR
	 * 
	 * Defines the key for the shadow color style. The type of the value is int.
	 * Value is "shadowColor".
	 */
	STYLE_SHADOWCOLOR: 'shadowColor',
			
	/**
	 * Variable: STYLE_SHADOW_OPACITY
	 * 
	 * Defines the key for the shadow opacity style. The type of the value is int.
	 * Value is "shadowOpacity".
	 */
	STYLE_SHADOW_OPACITY: 'shadowOpacity',
	
	/**
	 * Variable: STYLE_SEGMENT
	 * 
	 * Defines the key for the segment style. The type of this value is float
	 * and the value represents the size of the horizontal segment of the
	 * entity relation style. Default is ENTITY_SEGMENT. Value is "segment".
	 */
	STYLE_SEGMENT: 'segment',
	
	/**
	 * Variable: STYLE_ENDARROW
	 *
	 * Defines the key for the end arrow marker. Possible values are all
	 * constants with an ARROW-prefix. This is only used in <mxConnector>.
	 * Value is "endArrow".
	 *
	 * Example:
	 * (code)
	 * style[mxConstants.STYLE_ENDARROW] = mxConstants.ARROW_CLASSIC;
	 * (end)
	 */
	STYLE_ENDARROW: 'endArrow',

	/**
	 * Variable: STYLE_STARTARROW
	 * 
	 * Defines the key for the start arrow marker. Possible values are all
	 * constants with an ARROW-prefix. This is only used in <mxConnector>.
	 * See <STYLE_ENDARROW>. Value is "startArrow".
	 */
	STYLE_STARTARROW: 'startArrow',

	/**
	 * Variable: STYLE_ENDSIZE
	 * 
	 * Defines the key for the endSize style. The type of this value is numeric
	 * and the value represents the size of the end marker in pixels. Value is
	 * "endSize".
	 */
	STYLE_ENDSIZE: 'endSize',

	/**
	 * Variable: STYLE_STARTSIZE
	 * 
	 * Defines the key for the startSize style. The type of this value is
	 * numeric and the value represents the size of the start marker or the
	 * size of the swimlane title region depending on the shape it is used for.
	 * Value is "startSize".
	 */
	STYLE_STARTSIZE: 'startSize',

	/**
	 * Variable: STYLE_FIXED_HEADER
	 *
	 * Defines the key for the fixedHeader style. If true, the swimlane header
	 * is always rendered even when startSize is 0. If false, a startSize of 0
	 * causes the shape to fall back to non-swimlane rendering (eg label bounds
	 * from mxShape). Default is true for swimlanes, subclasses may override
	 * via fixedHeaderDefault. Value is "fixedHeader".
	 */
	STYLE_FIXED_HEADER: 'fixedHeader',

	/**
	 * Variable: STYLE_SWIMLANE_LINE
	 * 
	 * Defines the key for the swimlaneLine style. This style specifies whether
	 * the line between the title and body of a swimlane should be visible. Use
	 * 0 for hidden or 1 (default) for visible. Value is "swimlaneLine".
	 */
	STYLE_SWIMLANE_LINE: 'swimlaneLine',

	/**
	 * Variable: STYLE_SWIMLANE_HEAD
	 * 
	 * Defines the key for the swimlaneHead style. This style specifies whether
	 * the title region of a swimlane should be visible. Use 0 for hidden or 1
	 * (default) for visible. Value is "swimlaneHead".
	 */
	STYLE_SWIMLANE_HEAD: 'swimlaneHead',

	/**
	 * Variable: STYLE_SWIMLANE_BODY
	 * 
	 * Defines the key for the swimlaneBody style. This style specifies whether
	 * the body region of a swimlane should be visible. Use 0 for hidden or 1
	 * (default) for visible. Value is "swimlaneBody".
	 */
	STYLE_SWIMLANE_BODY: 'swimlaneBody',

	/**
	 * Variable: STYLE_FOOTER_SIZE
	 *
	 * Defines the key for the footerSize style. This style specifies the size of
	 * an additional filled, bordered region painted at the end of a swimlane
	 * opposite the title (the "footer"), or at the bottom of a rectangle. Use 0
	 * (default) for no footer. Value is "footerSize".
	 */
	STYLE_FOOTER_SIZE: 'footerSize',

	/**
	 * Variable: STYLE_FOOTER_COLOR
	 *
	 * Defines the key for the footerColor style. This style specifies the fill
	 * color of the footer region of a rectangle (see <STYLE_FOOTER_SIZE>). If
	 * not specified then the stroke color is used. Value is "footerColor".
	 */
	STYLE_FOOTER_COLOR: 'footerColor',

	/**
	 * Variable: STYLE_CENTER_RADIUS
	 *
	 * Defines the key for the centerRadius style. This style specifies the
	 * radius of an additional filled circle painted at the center of an
	 * ellipse, e.g. for UML final states. Use 0 (default) for no center
	 * circle. Value is "centerRadius".
	 */
	STYLE_CENTER_RADIUS: 'centerRadius',

	/**
	 * Variable: STYLE_CENTER_COLOR
	 *
	 * Defines the key for the centerColor style. This style specifies the
	 * fill color of the center circle of an ellipse (see
	 * <STYLE_CENTER_RADIUS>). If not specified then the stroke color is
	 * used. Value is "centerColor".
	 */
	STYLE_CENTER_COLOR: 'centerColor',

	/**
	 * Variable: STYLE_ENDFILL
	 * 
	 * Defines the key for the endFill style. Use 0 for no fill or 1 (default)
	 * for fill. (This style is only exported via <mxImageExport>.) Value is
	 * "endFill".
	 */
	STYLE_ENDFILL: 'endFill',

	/**
	 * Variable: STYLE_ENDFILLCOLOR
	 * 
	 * Defines the key for the endFillColor style. If not specified then the
	 * stroke color is used to fill the markers. Value is "endFillColor".
	 */
	STYLE_ENDFILLCOLOR: 'endFillColor',

	/**
	 * Variable: STYLE_ENDSTROKECOLOR
	 * 
	 * Defines the key for the endStrokeColor style. If not specified then the
	 * stroke color is used to stroke the markers. Value is "endStrokeColor".
	 */
	STYLE_ENDSTROKECOLOR: 'endStrokeColor',

	/**
	 * Variable: STYLE_STARTFILL
	 * 
	 * Defines the key for the startFill style. Use 0 for no fill or 1 (default)
	 * for fill. (This style is only exported via <mxImageExport>.) Value is
	 * "startFill".
	 */
	STYLE_STARTFILL: 'startFill',

	/**
	 * Variable: STYLE_STARTFILLCOLOR
	 * 
	 * Defines the key for the startFillColor style. If not specified then the
	 * stroke color is used to fill the markers. Value is "startFillColor".
	 */
	STYLE_STARTFILLCOLOR: 'startFillColor',

	/**
	 * Variable: STYLE_STARTSTROKECOLOR
	 * 
	 * Defines the key for the startStrokeColor style. If not specified then the
	 * stroke color is used to stroke the markers. Value is "startStrokeColor".
	 */
	STYLE_STARTSTROKECOLOR: 'startStrokeColor',

	/**
	 * Variable: STYLE_DASHED
	 * 
	 * Defines the key for the dashed style. Use 0 (default) for non-dashed or 1
	 * for dashed. Value is "dashed".
	 */
	STYLE_DASHED: 'dashed',

	/**
	 * Variable: STYLE_DASH_PATTERN
	 * 
	 * Defines the key for the dashed pattern style in SVG and image exports.
	 * The type of this value is a space separated list of numbers that specify
	 * a custom-defined dash pattern. Dash styles are defined in terms of the
	 * length of the dash (the drawn part of the stroke) and the length of the
	 * space between the dashes. The lengths are relative to the line width: a
	 * length of "1" is equal to the line width. This style
	 * is only used in the <mxConnector> shape. Value is "dashPattern".
	 */
	STYLE_DASH_PATTERN: 'dashPattern',

	/**
	 * Variable: STYLE_FIX_DASH
	 * 
	 * Defines the key for the fixDash style. Use 0 (default) for dash patterns
	 * that depend on the linewidth and 1 for dash patterns that ignore the
	 * line width. Value is "fixDash".
	 */
	STYLE_FIX_DASH: 'fixDash',

	/**
	 * Variable: STYLE_ROUNDED
	 * 
	 * Defines the key for the rounded style. The type of this value is
	 * Boolean. For edges this determines whether or not joins between edges
	 * segments are smoothed to a rounded finish. For vertices that have the
	 * rectangle shape, this determines whether or not the rectangle is
	 * rounded. Use 0 (default) for non-rounded or 1 for rounded. Value is
	 * "rounded".
	 */
	STYLE_ROUNDED: 'rounded',

	/**
	 * Variable: STYLE_CURVED
	 * 
	 * Defines the key for the curved style. The type of this value is
	 * Boolean. It is only applicable for connector shapes. Use 0 (default)
	 * for non-curved or 1 for curved. Value is "curved".
	 */
	STYLE_CURVED: 'curved',

	/**
	 * Variable: STYLE_BEZIER
	 * 
	 * Defines the key for the bezier style. The type of this value is
	 * Boolean. It is only applicable for connector shapes. Use 0 (default)
	 * for non-bezier or 1 for cubic bezier curves. Points are interpreted
	 * directly as bezier control points: [anchor0, cp1, cp2, anchor1, cp3, cp4, anchor2, ...]
	 * Total points should be 3n+1 where n is the number of bezier segments.
	 * Value is "bezier".
	 */
	STYLE_BEZIER: 'bezier',

	/**
	 * Variable: STYLE_ARCSIZE
	 * 
	 * Defines the rounding factor for a rounded rectangle in percent (without
	 * the percent sign). Possible values are between 0 and 100. If this value
	 * is not specified then RECTANGLE_ROUNDING_FACTOR * 100 is used. For
	 * edges, this defines the absolute size of rounded corners in pixels. If
	 * this values is not specified then LINE_ARCSIZE is used.
	 * (This style is only exported via <mxImageExport>.) Value is "arcSize".
	 */
	STYLE_ARCSIZE: 'arcSize',

	/**
	 * Variable: STYLE_ABSOLUTE_ARCSIZE
	 * 
	 * Defines the key for the absolute arc size style. This specifies if
	 * arcSize for rectangles is abolute or relative. Possible values are 1
	 * and 0 (default). Value is "absoluteArcSize".
	 */
	STYLE_ABSOLUTE_ARCSIZE: 'absoluteArcSize',

	/**
	 * Variable: STYLE_SOURCE_PERIMETER_SPACING
	 * 
	 * Defines the key for the source perimeter spacing. The type of this value
	 * is numeric. This is the distance between the source connection point of
	 * an edge and the perimeter of the source vertex in pixels. This style
	 * only applies to edges. Value is "sourcePerimeterSpacing".
	 */
	STYLE_SOURCE_PERIMETER_SPACING: 'sourcePerimeterSpacing',

	/**
	 * Variable: STYLE_TARGET_PERIMETER_SPACING
	 * 
	 * Defines the key for the target perimeter spacing. The type of this value
	 * is numeric. This is the distance between the target connection point of
	 * an edge and the perimeter of the target vertex in pixels. This style
	 * only applies to edges. Value is "targetPerimeterSpacing".
	 */
	STYLE_TARGET_PERIMETER_SPACING: 'targetPerimeterSpacing',

	/**
	 * Variable: STYLE_FIXED_POINT_SPACING
	 *
	 * Defines the key for the fixed point spacing style. If this is 1 then
	 * <STYLE_SOURCE_PERIMETER_SPACING> and <STYLE_TARGET_PERIMETER_SPACING>
	 * of the edge also apply to ends that are attached to a fixed connection
	 * point: after routing, such an end is moved by the spacing towards its
	 * neighbouring point of the route (away from it for negative values) but
	 * never past it. Possible values are 1 and 0 (default). This style only
	 * applies to edges. Value is "fixedPointSpacing".
	 */
	STYLE_FIXED_POINT_SPACING: 'fixedPointSpacing',

	/**
	 * Variable: STYLE_PERIMETER_SPACING
	 * 
	 * Defines the key for the perimeter spacing. This is the distance between
	 * the connection point and the perimeter in pixels. When used in a vertex
	 * style, this applies to all incoming edges to floating ports (edges that
	 * terminate on the perimeter of the vertex). When used in an edge style,
	 * this spacing applies to the source and target separately, if they
	 * terminate in floating ports (on the perimeter of the vertex). Value is
	 * "perimeterSpacing".
	 */
	STYLE_PERIMETER_SPACING: 'perimeterSpacing',

	/**
	 * Variable: STYLE_LABEL_PERIMETER
	 * 
	 * Defines the key for the label perimeter style of a vertex. If this is 1
	 * and the label of the vertex is placed outside the shape on one side (a
	 * verticalLabelPosition of top or bottom with a labelPosition of center,
	 * or a labelPosition of left or right with a verticalLabelPosition of
	 * middle), then edges that meet the vertex on that side end at the far
	 * edge of the label instead of crossing the label to the shape, as in
	 * cloud architecture diagrams. Edges on the other sides are unchanged.
	 * Rotated and flipped vertices are not affected. Possible values are 1
	 * and 0 (default). See <mxGraphView.getLabelPerimeterSide>. Value is
	 * "labelPerimeter".
	 */
	STYLE_LABEL_PERIMETER: 'labelPerimeter',

	/**
	 * Variable: STYLE_SPACING
	 * 
	 * Defines the key for the spacing. The value represents the spacing, in
	 * pixels, added to each side of a label in a vertex (style applies to
	 * vertices only). Value is "spacing".
	 */
	STYLE_SPACING: 'spacing',

	/**
	 * Variable: STYLE_SPACING_TOP
	 * 
	 * Defines the key for the spacingTop style. The value represents the
	 * spacing, in pixels, added to the top side of a label in a vertex (style
	 * applies to vertices only). Value is "spacingTop".
	 */
	STYLE_SPACING_TOP: 'spacingTop',

	/**
	 * Variable: STYLE_SPACING_LEFT
	 * 
	 * Defines the key for the spacingLeft style. The value represents the
	 * spacing, in pixels, added to the left side of a label in a vertex (style
	 * applies to vertices only). Value is "spacingLeft".
	 */
	STYLE_SPACING_LEFT: 'spacingLeft',

	/**
	 * Variable: STYLE_SPACING_BOTTOM
	 * 
	 * Defines the key for the spacingBottom style The value represents the
	 * spacing, in pixels, added to the bottom side of a label in a vertex
	 * (style applies to vertices only). Value is "spacingBottom".
	 */
	STYLE_SPACING_BOTTOM: 'spacingBottom',

	/**
	 * Variable: STYLE_SPACING_RIGHT
	 * 
	 * Defines the key for the spacingRight style The value represents the
	 * spacing, in pixels, added to the right side of a label in a vertex (style
	 * applies to vertices only). Value is "spacingRight".
	 */
	STYLE_SPACING_RIGHT: 'spacingRight',

	/**
	 * Variable: STYLE_HORIZONTAL
	 * 
	 * Defines the key for the horizontal style. Possible values are
	 * true or false. This value only applies to vertices. If the <STYLE_SHAPE>
	 * is "SHAPE_SWIMLANE" a value of false indicates that the
	 * swimlane should be drawn vertically, true indicates to draw it
	 * horizontally. If the shape style does not indicate that this vertex is a
	 * swimlane, this value affects only whether the label is drawn
	 * horizontally or vertically. Value is "horizontal".
	 */
	STYLE_HORIZONTAL: 'horizontal',

	/**
	 * Variable: STYLE_DIRECTION
	 * 
	 * Defines the key for the direction style. The direction style is used
	 * to specify the direction of certain shapes (eg. <mxTriangle>).
	 * Possible values are <DIRECTION_EAST> (default), <DIRECTION_WEST>,
	 * <DIRECTION_NORTH> and <DIRECTION_SOUTH>. Value is "direction".
	 */
	STYLE_DIRECTION: 'direction',

	/**
	 * Variable: STYLE_ANCHOR_POINT_DIRECTION
	 * 
	 * Defines the key for the anchorPointDirection style. The defines if the
	 * direction style should be taken into account when computing the fixed
	 * point location for connected edges. Default is 1 (yes). Set this to 0
	 * to ignore the direction style for fixed connection points. Value is
	 * "anchorPointDirection".
	 */
	STYLE_ANCHOR_POINT_DIRECTION: 'anchorPointDirection',

	/**
	 * Variable: STYLE_ELBOW
	 * 
	 * Defines the key for the elbow style. Possible values are
	 * <ELBOW_HORIZONTAL> and <ELBOW_VERTICAL>. Default is <ELBOW_HORIZONTAL>.
	 * This defines how the three segment orthogonal edge style leaves its
	 * terminal vertices. The vertical style leaves the terminal vertices at
	 * the top and bottom sides. Value is "elbow".
	 */
	STYLE_ELBOW: 'elbow',

	/**
	 * Variable: STYLE_FONTCOLOR
	 * 
	 * Defines the key for the fontColor style. Possible values are all HTML
	 * color names or HEX codes. Value is "fontColor".
	 */
	STYLE_FONTCOLOR: 'fontColor',

	/**
	 * Variable: STYLE_FONTFAMILY
	 * 
	 * Defines the key for the fontFamily style. Possible values are names such
	 * as * Arial; Dialog; Verdana; Times New Roman or "inherit" to inherit the
	 * value from the parent. The value is of type String. Value is fontFamily.
	 */
	STYLE_FONTFAMILY: 'fontFamily',

	/**
	 * Variable: STYLE_FONTSIZE
	 * 
	 * Defines the key for the fontSize style (in px) or "inherit" to inherit
	 * the value from the parent. The type of the value is int. Value is
	 * "fontSize".
	 */
	STYLE_FONTSIZE: 'fontSize',

	/**
	 * Variable: STYLE_FONTSTYLE
	 * 
	 * Defines the key for the fontStyle style. Values may be any logical AND
	 * (sum) of <FONT_BOLD>, <FONT_ITALIC> and <FONT_UNDERLINE>.
	 * The type of the value is int. Value is "fontStyle".
	 */
	STYLE_FONTSTYLE: 'fontStyle',
	
	/**
	 * Variable: STYLE_ASPECT
	 * 
	 * Defines the key for the aspect style. Possible values are empty or fixed.
	 * If fixed is used then the aspect ratio of the cell will be maintained
	 * when resizing. Default is empty. Value is "aspect".
	 */
	STYLE_ASPECT: 'aspect',

	/**
	 * Variable: STYLE_AUTOSIZE
	 * 
	 * Defines the key for the autosize style. This specifies if a cell should be
	 * resized automatically if the value has changed. Possible values are 0 or 1.
	 * Default is 0. See <mxGraph.isAutoSizeCell>. This is normally combined with
	 * <STYLE_RESIZABLE> to disable manual sizing. Value is "autosize".
	 */
	STYLE_AUTOSIZE: 'autosize',

	/**
	 * Variable: STYLE_AUTOSIZE_GRID
	 * 
	 * Defines if the grid should be used for autosize. Default is null, meaning
	 * the current state of gridEnabled in the graph is used. Possible values are
	 * null, 0 or 1, meaning use default, ignore or use the grid. Value is
	 * "autosizeGrid".
	 */
	STYLE_AUTOSIZE_GRID: 'autosizeGrid',

	/**
	 * Variable: STYLE_FIXED_WIDTH
	 * 
	 * Defines the key for the fixedWidth style. This specifies if the width should
	 * be changed if a cell is resized. Possible values are 0 or 1. Default is 0.
	 * Value is "fixedWidth".
	 */
	STYLE_FIXED_WIDTH: 'fixedWidth',

	/**
	 * Variable: STYLE_FOLDABLE
	 * 
	 * Defines the key for the foldable style. This specifies if a cell is foldable
	 * using a folding icon. Possible values are 0 or 1. Default is 1. See
	 * <mxGraph.isCellFoldable>. Value is "foldable".
	 */
	STYLE_FOLDABLE: 'foldable',

	/**
	 * Variable: STYLE_GROUP_PADDING
	 *
	 * Defines the key for the groupPadding style. This specifies the padding
	 * in pixels between the children of a group and the group bounds when
	 * using extendParent or contractParent. Accepts 1-4 space-separated
	 * values in CSS TRBL order (see mxUtils.parsePadding). Default is 0.
	 * Value is "groupPadding".
	 */
	STYLE_GROUP_PADDING: 'groupPadding',

	/**
	 * Variable: STYLE_EDITABLE
	 * 
	 * Defines the key for the editable style. This specifies if the value of
	 * a cell can be edited using the in-place editor. Possible values are 0 or
	 * 1. Default is 1. See <mxGraph.isCellEditable>. Value is "editable".
	 */
	STYLE_EDITABLE: 'editable',

	/**
	 * Variable: STYLE_BACKGROUND_OUTLINE
	 * 
	 * Defines the key for the backgroundOutline style. This specifies if a
	 * only the background of a cell should be painted when it is highlighted.
	 * Possible values are 0 or 1. Default is 0. Value is "backgroundOutline".
	 */
	STYLE_BACKGROUND_OUTLINE: 'backgroundOutline',

	/**
	 * Variable: STYLE_BENDABLE
	 * 
	 * Defines the key for the bendable style. This specifies if the control
	 * points of an edge can be moved. Possible values are 0 or 1. Default is
	 * 1. See <mxGraph.isCellBendable>. Value is "bendable".
	 */
	STYLE_BENDABLE: 'bendable',

	/**
	 * Variable: STYLE_COLLAPSED_POINTS
	 *
	 * Defines the key for the collapsedPoints style. This specifies if the
	 * control points of an edge are used while one of its terminals is
	 * replaced by a collapsed ancestor in the view. If this is 0 then the
	 * edge is routed as if it had no control points in that case. The stored
	 * points are not changed and are used again once the terminals are
	 * visible. Possible values are 0 or 1. Default is 1. See
	 * <mxGraphView.isCollapsedPointsIgnored>. Value is "collapsedPoints".
	 */
	STYLE_COLLAPSED_POINTS: 'collapsedPoints',

	/**
	 * Variable: STYLE_MOVABLE
	 * 
	 * Defines the key for the movable style. This specifies if a cell can
	 * be moved. Possible values are 0 or 1. Default is 1. See
	 * <mxGraph.isCellMovable>. Value is "movable".
	 */
	STYLE_MOVABLE: 'movable',

	/**
	 * Variable: STYLE_RESIZABLE
	 * 
	 * Defines the key for the resizable style. This specifies if a cell can
	 * be resized. Possible values are 0 or 1. Default is 1. See
	 * <mxGraph.isCellResizable>. Value is "resizable".
	 */
	STYLE_RESIZABLE: 'resizable',

	/**
	 * Variable: STYLE_RESIZE_WIDTH
	 * 
	 * Defines the key for the resizeWidth style. This specifies if a cell's
	 * width is resized if the parent is resized. If this is 1 then the width
	 * will be resized even if the cell's geometry is relative. If this is 0
	 * then the cell's width will not be resized. Default is not defined. Value
	 * is "resizeWidth".
	 */
	STYLE_RESIZE_WIDTH: 'resizeWidth',

	/**
	 * Variable: STYLE_RESIZE_WIDTH
	 * 
	 * Defines the key for the resizeHeight style. This specifies if a cell's
	 * height if resize if the parent is resized. If this is 1 then the height
	 * will be resized even if the cell's geometry is relative. If this is 0
	 * then the cell's height will not be resized. Default is not defined. Value
	 * is "resizeHeight".
	 */
	STYLE_RESIZE_HEIGHT: 'resizeHeight',

	/**
	 * Variable: STYLE_ROTATABLE
	 * 
	 * Defines the key for the rotatable style. This specifies if a cell can
	 * be rotated. Possible values are 0 or 1. Default is 1. See
	 * <mxGraph.isCellRotatable>. Value is "rotatable".
	 */
	STYLE_ROTATABLE: 'rotatable',

	/**
	 * Variable: STYLE_CLONEABLE
	 * 
	 * Defines the key for the cloneable style. This specifies if a cell can
	 * be cloned. Possible values are 0 or 1. Default is 1. See
	 * <mxGraph.isCellCloneable>. Value is "cloneable".
	 */
	STYLE_CLONEABLE: 'cloneable',

	/**
	 * Variable: STYLE_DELETABLE
	 * 
	 * Defines the key for the deletable style. This specifies if a cell can be
	 * deleted. Possible values are 0 or 1. Default is 1. See
	 * <mxGraph.isCellDeletable>. Value is "deletable".
	 */
	STYLE_DELETABLE: 'deletable',

	/**
	 * Variable: STYLE_SHAPE
	 * 
	 * Defines the key for the shape. Possible values are all constants with
	 * a SHAPE-prefix or any newly defined shape names. Value is "shape".
	 */
	STYLE_SHAPE: 'shape',

	/**
	 * Variable: STYLE_EDGE
	 * 
	 * Defines the key for the edge style. Possible values are the functions
	 * defined in <mxEdgeStyle>. Value is "edgeStyle".
	 */
	STYLE_EDGE: 'edgeStyle',

	/**
	 * Variable: STYLE_JETTY_SIZE
	 * 
	 * Defines the key for the jetty size in <mxEdgeStyle.OrthConnector>.
	 * Default is 10. Possible values are all numeric values or "auto".
	 * Jetty size is the minimum length of the orthogonal segment before
	 * it attaches to a shape.
	 * Value is "jettySize".
	 */
	STYLE_JETTY_SIZE: 'jettySize',

	/**
	 * Variable: STYLE_SOURCE_JETTY_SIZE
	 * 
	 * Defines the key for the jetty size in <mxEdgeStyle.OrthConnector>.
	 * Default is 10. Possible values are numeric values or "auto". This has
	 * precedence over <STYLE_JETTY_SIZE>. Value is "sourceJettySize".
	 */
	STYLE_SOURCE_JETTY_SIZE: 'sourceJettySize',

	/**
	 * Variable: targetJettySize
	 * 
	 * Defines the key for the jetty size in <mxEdgeStyle.OrthConnector>.
	 * Default is 10. Possible values are numeric values or "auto". This has
	 * precedence over <STYLE_JETTY_SIZE>. Value is "targetJettySize".
	 */
	STYLE_TARGET_JETTY_SIZE: 'targetJettySize',

	/**
	 * Variable: STYLE_LOOP
	 * 
	 * Defines the key for the loop style. Possible values are the functions
	 * defined in <mxEdgeStyle>. Value is "loopStyle". Default is
	 * <mxGraph.defaultLoopStylean>.
	 */
	STYLE_LOOP: 'loopStyle',

	/**
	 * Variable: STYLE_ORTHOGONAL_LOOP
	 * 
	 * Defines the key for the orthogonal loop style. Possible values are 0 and
	 * 1. Default is 0. Value is "orthogonalLoop". Use this style to specify
	 * if loops with no waypoints and defined anchor points should be routed
	 * using <STYLE_LOOP> or not routed.
	 */
	STYLE_ORTHOGONAL_LOOP: 'orthogonalLoop',

	/**
	 * Variable: STYLE_ROUTING_CENTER_X
	 * 
	 * Defines the key for the horizontal routing center. Possible values are
	 * between -0.5 and 0.5. This is the relative offset from the center used
	 * for connecting edges. The type of this value is numeric. Value is
	 * "routingCenterX".
	 */
	STYLE_ROUTING_CENTER_X: 'routingCenterX',

	/**
	 * Variable: STYLE_ROUTING_CENTER_Y
	 * 
	 * Defines the key for the vertical routing center. Possible values are
	 * between -0.5 and 0.5. This is the relative offset from the center used
	 * for connecting edges. The type of this value is numeric. Value is
	 * "routingCenterY".
	 */
	STYLE_ROUTING_CENTER_Y: 'routingCenterY',

	/**
	 * Variable: STYLE_CLIP_PATH
	 * 
	 * Defines image CSS clip-path. Value used as is.
	 */
	STYLE_CLIP_PATH: 'clipPath',

	/**
	 * Variable: FONT_BOLD
	 * 
	 * Constant for bold fonts. Default is 1.
	 */
	FONT_BOLD: 1,

	/**
	 * Variable: FONT_ITALIC
	 * 
	 * Constant for italic fonts. Default is 2.
	 */
	FONT_ITALIC: 2,

	/**
	 * Variable: FONT_UNDERLINE
	 * 
	 * Constant for underlined fonts. Default is 4.
	 */
	FONT_UNDERLINE: 4,

	/**
	 * Variable: FONT_STRIKETHROUGH
	 *
	 * Constant for strikthrough fonts. Default is 8.
	 */
	FONT_STRIKETHROUGH: 8,

	/**
	 * Variable: FONT_UNDERLINE_DOTTED
	 *
	 * Constant for dotted text decorations. Only takes effect together
	 * with <FONT_UNDERLINE> or <FONT_STRIKETHROUGH> and renders all text
	 * decorations of the label dotted. Default is 16.
	 */
	FONT_UNDERLINE_DOTTED: 16,

	/**
	 * Variable: SHAPE_RECTANGLE
	 * 
	 * Name under which <mxRectangleShape> is registered in <mxCellRenderer>.
	 * Default is rectangle.
	 */
	SHAPE_RECTANGLE: 'rectangle',

	/**
	 * Variable: SHAPE_ELLIPSE
	 * 
	 * Name under which <mxEllipse> is registered in <mxCellRenderer>.
	 * Default is ellipse.
	 */
	SHAPE_ELLIPSE: 'ellipse',

	/**
	 * Variable: SHAPE_DOUBLE_ELLIPSE
	 * 
	 * Name under which <mxDoubleEllipse> is registered in <mxCellRenderer>.
	 * Default is doubleEllipse.
	 */
	SHAPE_DOUBLE_ELLIPSE: 'doubleEllipse',

	/**
	 * Variable: SHAPE_RHOMBUS
	 * 
	 * Name under which <mxRhombus> is registered in <mxCellRenderer>.
	 * Default is rhombus.
	 */
	SHAPE_RHOMBUS: 'rhombus',

	/**
	 * Variable: SHAPE_LINE
	 * 
	 * Name under which <mxLine> is registered in <mxCellRenderer>.
	 * Default is line.
	 */
	SHAPE_LINE: 'line',

	/**
	 * Variable: SHAPE_IMAGE
	 * 
	 * Name under which <mxImageShape> is registered in <mxCellRenderer>.
	 * Default is image.
	 */
	SHAPE_IMAGE: 'image',
	
	/**
	 * Variable: SHAPE_ARROW
	 * 
	 * Name under which <mxArrow> is registered in <mxCellRenderer>.
	 * Default is arrow.
	 */
	SHAPE_ARROW: 'arrow',
	
	/**
	 * Variable: SHAPE_ARROW_CONNECTOR
	 * 
	 * Name under which <mxArrowConnector> is registered in <mxCellRenderer>.
	 * Default is arrowConnector.
	 */
	SHAPE_ARROW_CONNECTOR: 'arrowConnector',
	
	/**
	 * Variable: SHAPE_LABEL
	 * 
	 * Name under which <mxLabel> is registered in <mxCellRenderer>.
	 * Default is label.
	 */
	SHAPE_LABEL: 'label',
	
	/**
	 * Variable: SHAPE_CYLINDER
	 * 
	 * Name under which <mxCylinder> is registered in <mxCellRenderer>.
	 * Default is cylinder.
	 */
	SHAPE_CYLINDER: 'cylinder',
	
	/**
	 * Variable: SHAPE_SWIMLANE
	 * 
	 * Name under which <mxSwimlane> is registered in <mxCellRenderer>.
	 * Default is swimlane.
	 */
	SHAPE_SWIMLANE: 'swimlane',
		
	/**
	 * Variable: SHAPE_CONNECTOR
	 * 
	 * Name under which <mxConnector> is registered in <mxCellRenderer>.
	 * Default is connector.
	 */
	SHAPE_CONNECTOR: 'connector',

	/**
	 * Variable: SHAPE_ACTOR
	 * 
	 * Name under which <mxActor> is registered in <mxCellRenderer>.
	 * Default is actor.
	 */
	SHAPE_ACTOR: 'actor',
		
	/**
	 * Variable: SHAPE_CLOUD
	 * 
	 * Name under which <mxCloud> is registered in <mxCellRenderer>.
	 * Default is cloud.
	 */
	SHAPE_CLOUD: 'cloud',
		
	/**
	 * Variable: SHAPE_TRIANGLE
	 * 
	 * Name under which <mxTriangle> is registered in <mxCellRenderer>.
	 * Default is triangle.
	 */
	SHAPE_TRIANGLE: 'triangle',
		
	/**
	 * Variable: SHAPE_HEXAGON
	 * 
	 * Name under which <mxHexagon> is registered in <mxCellRenderer>.
	 * Default is hexagon.
	 */
	SHAPE_HEXAGON: 'hexagon',

	/**
	 * Variable: ARROW_CLASSIC
	 * 
	 * Constant for classic arrow markers.
	 */
	ARROW_CLASSIC: 'classic',

	/**
	 * Variable: ARROW_CLASSIC_THIN
	 * 
	 * Constant for thin classic arrow markers.
	 */
	ARROW_CLASSIC_THIN: 'classicThin',

	/**
	 * Variable: ARROW_BLOCK
	 * 
	 * Constant for block arrow markers.
	 */
	ARROW_BLOCK: 'block',

	/**
	 * Variable: ARROW_BLOCK_THIN
	 * 
	 * Constant for thin block arrow markers.
	 */
	ARROW_BLOCK_THIN: 'blockThin',

	/**
	 * Variable: ARROW_OPEN
	 * 
	 * Constant for open arrow markers.
	 */
	ARROW_OPEN: 'open',

	/**
	 * Variable: ARROW_OPEN_THIN
	 * 
	 * Constant for thin open arrow markers.
	 */
	ARROW_OPEN_THIN: 'openThin',

	/**
	 * Variable: ARROW_OVAL
	 * 
	 * Constant for oval arrow markers.
	 */
	ARROW_OVAL: 'oval',

	/**
	 * Variable: ARROW_DIAMOND
	 * 
	 * Constant for diamond arrow markers.
	 */
	ARROW_DIAMOND: 'diamond',

	/**
	 * Variable: ARROW_DIAMOND_THIN
	 * 
	 * Constant for thin diamond arrow markers.
	 */
	ARROW_DIAMOND_THIN: 'diamondThin',

	/**
	 * Variable: ALIGN_LEFT
	 * 
	 * Constant for left horizontal alignment. Default is left.
	 */
	ALIGN_LEFT: 'left',

	/**
	 * Variable: ALIGN_CENTER
	 * 
	 * Constant for center horizontal alignment. Default is center.
	 */
	ALIGN_CENTER: 'center',

	/**
	 * Variable: ALIGN_RIGHT
	 * 
	 * Constant for right horizontal alignment. Default is right.
	 */
	ALIGN_RIGHT: 'right',

	/**
	 * Variable: ALIGN_TOP
	 * 
	 * Constant for top vertical alignment. Default is top.
	 */
	ALIGN_TOP: 'top',

	/**
	 * Variable: ALIGN_MIDDLE
	 * 
	 * Constant for middle vertical alignment. Default is middle.
	 */
	ALIGN_MIDDLE: 'middle',

	/**
	 * Variable: ALIGN_BOTTOM
	 * 
	 * Constant for bottom vertical alignment. Default is bottom.
	 */
	ALIGN_BOTTOM: 'bottom',

	/**
	 * Variable: DIRECTION_NORTH
	 * 
	 * Constant for direction north. Default is north.
	 */
	DIRECTION_NORTH: 'north',

	/**
	 * Variable: DIRECTION_SOUTH
	 * 
	 * Constant for direction south. Default is south.
	 */
	DIRECTION_SOUTH: 'south',

	/**
	 * Variable: DIRECTION_EAST
	 * 
	 * Constant for direction east. Default is east.
	 */
	DIRECTION_EAST: 'east',

	/**
	 * Variable: DIRECTION_WEST
	 * 
	 * Constant for direction west. Default is west.
	 */
	DIRECTION_WEST: 'west',

	/**
	 * Variable: DIRECTION_RADIAL
	 * 
	 * Constant for direction radial. Default is radial.
	 */
	DIRECTION_RADIAL: 'radial',

	/**
	 * Variable: TEXT_DIRECTION_DEFAULT
	 * 
	 * Constant for text direction default. Default is an empty string. Use
	 * this value to use the default text direction of the operating system. 
	 */
	TEXT_DIRECTION_DEFAULT: '',

	/**
	 * Variable: TEXT_DIRECTION_AUTO
	 * 
	 * Constant for text direction automatic. Default is auto. Use this value
	 * to find the direction for a given text with <mxText.getAutoDirection>. 
	 */
	TEXT_DIRECTION_AUTO: 'auto',

	/**
	 * Variable: TEXT_DIRECTION_LTR
	 * 
	 * Constant for text direction left to right. Default is ltr. Use this
	 * value for left to right text direction.
	 */
	TEXT_DIRECTION_LTR: 'ltr',

	/**
	 * Variable: TEXT_DIRECTION_RTL
	 * 
	 * Constant for text direction right to left. Default is rtl. Use this
	 * value for right to left text direction.
	 */
	TEXT_DIRECTION_RTL: 'rtl',

	/**
	 * Variable: TEXT_DIRECTION_VERTICAL_LR
	 * 
	 * Constant for vertical text direction left to right. Default is ltr.
	 * Use this value for vertical left to right text direction.
	 */
	TEXT_DIRECTION_VERTICAL_LR: 'vertical-lr',

	/**
	 * Variable: TEXT_DIRECTION_VERTICAL_RL
	 * 
	 * Constant for vertical text direction right to left. Default is rtl.
	 * Use this value for vertical right to left text direction.
	 */
	TEXT_DIRECTION_VERTICAL_RL: 'vertical-rl',

	/**
	 * Variable: DIRECTION_MASK_NONE
	 * 
	 * Constant for no direction.
	 */
	DIRECTION_MASK_NONE: 0,

	/**
	 * Variable: DIRECTION_MASK_WEST
	 * 
	 * Bitwise mask for west direction.
	 */
	DIRECTION_MASK_WEST: 1,
	
	/**
	 * Variable: DIRECTION_MASK_NORTH
	 * 
	 * Bitwise mask for north direction.
	 */
	DIRECTION_MASK_NORTH: 2,

	/**
	 * Variable: DIRECTION_MASK_SOUTH
	 * 
	 * Bitwise mask for south direction.
	 */
	DIRECTION_MASK_SOUTH: 4,

	/**
	 * Variable: DIRECTION_MASK_EAST
	 * 
	 * Bitwise mask for east direction.
	 */
	DIRECTION_MASK_EAST: 8,
	
	/**
	 * Variable: DIRECTION_MASK_ALL
	 * 
	 * Bitwise mask for all directions.
	 */
	DIRECTION_MASK_ALL: 15,

	/**
	 * Variable: ELBOW_VERTICAL
	 * 
	 * Constant for elbow vertical. Default is horizontal.
	 */
	ELBOW_VERTICAL: 'vertical',

	/**
	 * Variable: ELBOW_HORIZONTAL
	 * 
	 * Constant for elbow horizontal. Default is horizontal.
	 */
	ELBOW_HORIZONTAL: 'horizontal',

	/**
	 * Variable: EDGESTYLE_ELBOW
	 * 
	 * Name of the elbow edge style. Can be used as a string value
	 * for the STYLE_EDGE style.
	 */
	EDGESTYLE_ELBOW: 'elbowEdgeStyle',

	/**
	 * Variable: EDGESTYLE_ENTITY_RELATION
	 * 
	 * Name of the entity relation edge style. Can be used as a string value
	 * for the STYLE_EDGE style.
	 */
	EDGESTYLE_ENTITY_RELATION: 'entityRelationEdgeStyle',

	/**
	 * Variable: EDGESTYLE_LOOP
	 * 
	 * Name of the loop edge style. Can be used as a string value
	 * for the STYLE_EDGE style.
	 */
	EDGESTYLE_LOOP: 'loopEdgeStyle',

	/**
	 * Variable: EDGESTYLE_SIDETOSIDE
	 * 
	 * Name of the side to side edge style. Can be used as a string value
	 * for the STYLE_EDGE style.
	 */
	EDGESTYLE_SIDETOSIDE: 'sideToSideEdgeStyle',

	/**
	 * Variable: EDGESTYLE_TOPTOBOTTOM
	 * 
	 * Name of the top to bottom edge style. Can be used as a string value
	 * for the STYLE_EDGE style.
	 */
	EDGESTYLE_TOPTOBOTTOM: 'topToBottomEdgeStyle',

	/**
	 * Variable: EDGESTYLE_ORTHOGONAL
	 * 
	 * Name of the generic orthogonal edge style. Can be used as a string value
	 * for the STYLE_EDGE style.
	 */
	EDGESTYLE_ORTHOGONAL: 'orthogonalEdgeStyle',

	/**
	 * Variable: EDGESTYLE_SEGMENT
	 * 
	 * Name of the generic segment edge style. Can be used as a string value
	 * for the STYLE_EDGE style.
	 */
	EDGESTYLE_SEGMENT: 'segmentEdgeStyle',
 
	/**
	 * Variable: PERIMETER_ELLIPSE
	 * 
	 * Name of the ellipse perimeter. Can be used as a string value
	 * for the STYLE_PERIMETER style.
	 */
	PERIMETER_ELLIPSE: 'ellipsePerimeter',

	/**
	 * Variable: PERIMETER_RECTANGLE
	 *
	 * Name of the rectangle perimeter. Can be used as a string value
	 * for the STYLE_PERIMETER style.
	 */
	PERIMETER_RECTANGLE: 'rectanglePerimeter',

	/**
	 * Variable: PERIMETER_RHOMBUS
	 * 
	 * Name of the rhombus perimeter. Can be used as a string value
	 * for the STYLE_PERIMETER style.
	 */
	PERIMETER_RHOMBUS: 'rhombusPerimeter',

	/**
	 * Variable: PERIMETER_HEXAGON
	 * 
	 * Name of the hexagon perimeter. Can be used as a string value 
	 * for the STYLE_PERIMETER style.
	 */
	PERIMETER_HEXAGON: 'hexagonPerimeter',

	/**
	 * Variable: PERIMETER_TRIANGLE
	 * 
	 * Name of the triangle perimeter. Can be used as a string value
	 * for the STYLE_PERIMETER style.
	 */
	PERIMETER_TRIANGLE: 'trianglePerimeter'
};
;
// ---- mxgraph/src/util/mxObjectIdentity.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
var mxObjectIdentity =
{
	/**
	 * Class: mxObjectIdentity
	 * 
	 * Identity for JavaScript objects and functions. This is implemented using
	 * a simple incrementing counter which is stored in each object under
	 * <FIELD_NAME>.
	 * 
	 * The identity for an object does not change during its lifecycle.
	 * 
	 * Variable: FIELD_NAME
	 * 
	 * Name of the field to be used to store the object ID. Default is
	 * <code>mxObjectId</code>.
	 */
	FIELD_NAME: 'mxObjectId',

	/**
	 * Variable: counter
	 * 
	 * Current counter.
	 */
	counter: 0,

	/**
	 * Function: get
	 * 
	 * Returns the ID for the given object or function or null if no object
	 * is specified.
	 */
	get: function(obj)
	{
		if (obj != null)
		{
			if (obj[mxObjectIdentity.FIELD_NAME] == null)
			{
				if (typeof obj === 'object')
				{
					var ctor = mxUtils.getFunctionName(obj.constructor);
					obj[mxObjectIdentity.FIELD_NAME] = ctor + '#' + mxObjectIdentity.counter++;
				}
				else if (typeof obj === 'function')
				{
					obj[mxObjectIdentity.FIELD_NAME] = 'Function#' + mxObjectIdentity.counter++;
				}
			}
			
			return obj[mxObjectIdentity.FIELD_NAME];
		}
		
		return null;
	},

	/**
	 * Function: clear
	 * 
	 * Deletes the ID from the given object or function.
	 */
	clear: function(obj)
	{
		if (typeof(obj) === 'object' || typeof obj === 'function')
		{
			delete obj[mxObjectIdentity.FIELD_NAME];
		}
	}

};

;
// ---- mxgraph/src/util/mxDictionary.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxDictionary
 *
 * A wrapper class for an associative array with object keys. Note: This
 * implementation uses <mxObjectIdentitiy> to turn object keys into strings.
 * 
 * Constructor: mxEventSource
 *
 * Constructs a new dictionary which allows object to be used as keys.
 */
function mxDictionary()
{
	this.clear();
};

/**
 * Function: map
 *
 * Stores the (key, value) pairs in this dictionary.
 */
mxDictionary.prototype.map = null;

/**
 * Function: clear
 *
 * Clears the dictionary.
 */
mxDictionary.prototype.clear = function()
{
	this.map = {};
};

/**
 * Function: get
 *
 * Returns the value for the given key.
 */
mxDictionary.prototype.get = function(key)
{
	var id = mxObjectIdentity.get(key);
	
	return this.map[id];
};

/**
 * Function: put
 *
 * Stores the value under the given key and returns the previous
 * value for that key.
 */
mxDictionary.prototype.put = function(key, value)
{
	var id = mxObjectIdentity.get(key);
	var previous = this.map[id];
	this.map[id] = value;
	
	return previous;
};

/**
 * Function: remove
 *
 * Removes the value for the given key and returns the value that
 * has been removed.
 */
mxDictionary.prototype.remove = function(key)
{
	var id = mxObjectIdentity.get(key);
	var previous = this.map[id];
	delete this.map[id];
	
	return previous;
};

/**
 * Function: getCount
 *
 * Returns the number of objects in this dictionary.
 */
mxDictionary.prototype.getCount = function()
{
	var count = 0;

	for (var key in this.map)
	{
		count++;
	}

	return count;
};

/**
 * Function: getKeys
 *
 * Returns all keys as an array.
 */
mxDictionary.prototype.getKeys = function()
{
	var result = [];
	
	for (var key in this.map)
	{
		result.push(key);
	}
	
	return result;
};

/**
 * Function: getValues
 *
 * Returns all values as an array.
 */
mxDictionary.prototype.getValues = function()
{
	var result = [];
	
	for (var key in this.map)
	{
		result.push(this.map[key]);
	}
	
	return result;
};

/**
 * Function: visit
 *
 * Visits all entries in the dictionary using the given function with the
 * following signature: function(key, value) where key is a string and
 * value is an object.
 * 
 * Parameters:
 * 
 * visitor - A function that takes the key and value as arguments.
 */
mxDictionary.prototype.visit = function(visitor)
{
	for (var key in this.map)
	{
		visitor(key, this.map[key]);
	}
};

;
// ---- mxgraph/src/util/mxPoint.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxPoint
 *
 * Implements a 2-dimensional vector with double precision coordinates.
 * 
 * Constructor: mxPoint
 *
 * Constructs a new point for the optional x and y coordinates. If no
 * coordinates are given, then the default values for <x> and <y> are used.
 */
function mxPoint(x, y)
{
	this.x = (x != null) ? x : 0;
	this.y = (y != null) ? y : 0;
};

/**
 * Variable: x
 *
 * Holds the x-coordinate of the point. Default is 0.
 */
mxPoint.prototype.x = null;

/**
 * Variable: y
 *
 * Holds the y-coordinate of the point. Default is 0.
 */
mxPoint.prototype.y = null;

/**
 * Function: equals
 * 
 * Returns true if the given object equals this point.
 */
mxPoint.prototype.equals = function(obj)
{
	return obj != null && obj.x == this.x && obj.y == this.y;
};

/**
 * Function: clone
 *
 * Returns a clone of this <mxPoint>.
 */
mxPoint.prototype.clone = function()
{
	// Handles subclasses as well
	return mxUtils.clone(this);
};

;
// ---- mxgraph/src/util/mxRectangle.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxRectangle
 *
 * Extends <mxPoint> to implement a 2-dimensional rectangle with double
 * precision coordinates.
 * 
 * Constructor: mxRectangle
 *
 * Constructs a new rectangle for the optional parameters. If no parameters
 * are given then the respective default values are used.
 */
function mxRectangle(x, y, width, height)
{
	mxPoint.call(this, x, y);

	this.width = (width != null) ? width : 0;
	this.height = (height != null) ? height : 0;
};

/**
 * Extends mxPoint.
 */
mxRectangle.prototype = new mxPoint();
mxRectangle.prototype.constructor = mxRectangle;

/**
 * Variable: width
 *
 * Holds the width of the rectangle. Default is 0.
 */
mxRectangle.prototype.width = null;

/**
 * Variable: height
 *
 * Holds the height of the rectangle. Default is 0.
 */
mxRectangle.prototype.height = null;

/**
 * Function: setRect
 * 
 * Sets this rectangle to the specified values
 */
mxRectangle.prototype.setRect = function(x, y, w, h)
{
    this.x = x;
    this.y = y;
    this.width = w;
    this.height = h;
};

/**
 * Function: getCenterX
 * 
 * Returns the x-coordinate of the center point.
 */
mxRectangle.prototype.getCenterX = function ()
{
	return this.x + this.width/2;
};

/**
 * Function: getCenterY
 * 
 * Returns the y-coordinate of the center point.
 */
mxRectangle.prototype.getCenterY = function ()
{
	return this.y + this.height/2;
};

/**
 * Function: add
 *
 * Adds the given rectangle to this rectangle.
 */
mxRectangle.prototype.add = function(rect)
{
	if (rect != null)
	{
		var minX = Math.min(this.x, rect.x);
		var minY = Math.min(this.y, rect.y);
		var maxX = Math.max(this.x + this.width, rect.x + rect.width);
		var maxY = Math.max(this.y + this.height, rect.y + rect.height);
		
		this.x = minX;
		this.y = minY;
		this.width = maxX - minX;
		this.height = maxY - minY;
	}
};

/**
 * Function: intersect
 * 
 * Changes this rectangle to where it overlaps with the given rectangle.
 */
mxRectangle.prototype.intersect = function(rect)
{
	if (rect != null)
	{
		var r1 = this.x + this.width;
		var r2 = rect.x + rect.width;
		
		var b1 = this.y + this.height;
		var b2 = rect.y + rect.height;
		
		this.x = Math.max(this.x, rect.x);
		this.y = Math.max(this.y, rect.y);
		this.width = Math.min(r1, r2) - this.x;
		this.height = Math.min(b1, b2) - this.y;
	}
};

/**
 * Function: intersectsPoint
 * 
 * Returns true if the given point is inside this rectangle.
 */
mxRectangle.prototype.intersectsPoint = function(x, y)
{
	return x >= this.x && x <= this.x + this.width &&
	       y >= this.y && y <= this.y + this.height;
};

/**
 * Function: grow
 *
 * Grows the rectangle by the given amount, that is, this method subtracts
 * the given amount from the x- and y-coordinates and adds twice the amount
 * to the width and height.
 */
mxRectangle.prototype.grow = function(amount)
{
	this.x -= amount;
	this.y -= amount;
	this.width += 2 * amount;
	this.height += 2 * amount;
	
	return this;
};

/**
 * Function: getPoint
 * 
 * Returns the top, left corner as a new <mxPoint>.
 */
mxRectangle.prototype.getPoint = function()
{
	return new mxPoint(this.x, this.y);
};

/**
 * Function: rotate90
 * 
 * Rotates this rectangle by 90 degree around its center point.
 */
mxRectangle.prototype.rotate90 = function()
{
	var t = (this.width - this.height) / 2;
	this.x += t;
	this.y -= t;
	var tmp = this.width;
	this.width = this.height;
	this.height = tmp;
};

/**
 * Function: equals
 * 
 * Returns true if the given object equals this rectangle.
 */
mxRectangle.prototype.equals = function(obj)
{
	return obj != null && obj.x == this.x && obj.y == this.y &&
		obj.width == this.width && obj.height == this.height;
};

/**
 * Function: fromPoint
 * 
 * Returns a new <mxRectangle> from the given <mxPoint>.
 */
mxRectangle.fromPoint = function(pt)
{
	return new mxRectangle(pt.x, pt.y, 0, 0);
};

/**
 * Function: fromRectangle
 * 
 * Returns a new <mxRectangle> which is a copy of the given rectangle.
 */
mxRectangle.fromRectangle = function(rect)
{
	return new mxRectangle(rect.x, rect.y, rect.width, rect.height);
};

;
// ---- mxgraph/src/util/mxUtils.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
var mxUtils =
{
	/**
	 * Class: mxUtils
	 * 
	 * A singleton class that provides cross-browser helper methods.
	 * This is a global functionality. To access the functions in this
	 * class, use the global classname appended by the functionname.
	 * You may have to load chrome://global/content/contentAreaUtils.js
	 * to disable certain security restrictions in Mozilla for the <open>,
	 * <save>, <saveAs> and <copy> function.
	 * 
	 * For example, the following code displays an error message:
	 * 
	 * (code)
	 * mxUtils.error('Browser is not supported!', 200, false);
	 * (end)
	 * 
	 * Variable: errorResource
	 * 
	 * Specifies the resource key for the title of the error window. If the
	 * resource for this key does not exist then the value is used as
	 * the title. Default is 'error'.
	 */
	errorResource: (mxClient.language != 'none') ? 'error' : '',
	
	/**
	 * Variable: closeResource
	 * 
	 * Specifies the resource key for the label of the close button. If the
	 * resource for this key does not exist then the value is used as
	 * the label. Default is 'close'.
	 */
	closeResource: (mxClient.language != 'none') ? 'close' : '',

	/**
	 * Variable: errorImage
	 * 
	 * Defines the image used for error dialogs.
	 */
	errorImage: mxClient.imageBasePath + '/error.gif',

	/**
	 * Variable: lightDarkColorSupported
	 * 
	 * Specifies if light-dark color values are supported by the browser. If
	 * not supported, then getLightDarkColor returns the light or dark color
	 * in the cssText property, depending on the value of preferDarkColor.
	 */
	lightDarkColorSupported: function()
	{
		var colorValue = 'light-dark(white, black)';
		var element = document.createElement('div');
		element.style.color = colorValue;

		// Handles generic-light-dark color function in Firefox 140+
		var temp = element.style.color;

		// Replaces generic-light-dark with ligh-dark
		if (temp != null && temp.substring(0, 19) === 'generic-light-dark(')
		{
			temp = temp.replace('generic-light-dark', 'light-dark');
		}
		
		return temp === colorValue;
	}(),
	
	/**
	 * Variable: preferDarkColor
	 * 
	 * Specifies if the dark color should be preferred if light-dark colors
	 * values are not supported.
	 */
	preferDarkColor: false,

	/**
	 * Variable: lightDarkColorRegex
	 * 
	 * Regular expression for parsing light-dark CSS values.
	 */
	lightDarkColorRegex: /light-dark\(\s*(#[0-9a-fA-F]{3,8}|rgba?\([^)]+\)|var\([^)]+\)|[a-zA-Z]+)\s*,\s*(#[0-9a-fA-F]{3,8}|rgba?\([^)]+\)|var\([^)]+\)|[a-zA-Z]+)\s*\)/,

	/**
	 * Variable: varColorRegex
	 * 
	 * Regular expression for parsing CSS var function colors.
	 */
	varColorRegex: /^var\([^)]+\)/,

	/**
	 * Variable: systemColorRegex
	 *
	 * Regular expression for CSS system colors, eg. Canvas and CanvasText.
	 */
	systemColorRegex: /^\s*(AccentColor|AccentColorText|ActiveText|ButtonBorder|ButtonFace|ButtonText|Canvas|CanvasText|Field|FieldText|GrayText|Highlight|HighlightText|LinkText|Mark|MarkText|SelectedItem|SelectedItemText|VisitedText)\s*$/i,

	/**
	 * Variable: hexColorRegex
	 * 
	 * Regular expression for parsing hex color values.
	 */
	hexColorRegex: /(^#[a-zA-Z0-9]*$)/,

	/**
	 * Variable: rgbaColorRegex
	 * 
	 * Regular expression for parsing rgba CSS values.
	 */
	rgbaColorRegex: /^rgba?[\s+]?\([\s+]?(\d+)[\s+]?,[\s+]?(\d+)[\s+]?,[\s+]?(\d+)[\s+]?/i,

	/**
	 * Canvas context for resolving named colors.
	 */
	canvasContext: function()
	{
		var result = null;

		try
		{
			result = document.createElement('canvas').getContext('2d');
		}
		catch (e)
		{
			// ignore
		}

		return result;
	}(),

	/**
	 * Variable: validInvalidColor
	 * 
	 * Used for checking if a given color is a valid color. Default is rgba(0, 0, 0, 0).
	 */
	validInvalidColor: 'rgba(0, 0, 0, 0)',

	/**
	 * Variable: normalizedValidInvalidColor
	 * 
	 * ValidInvalidColor with no spaces and in lowercase, ie. rgba(0,0,0,0).
	 */
	normalizedValidInvalidColor: 'rgba(0,0,0,0)',

	/**
	 * Function: removeCursors
	 * 
	 * Removes the cursors from the style of the given DOM node and its
	 * descendants.
	 * 
	 * Parameters:
	 * 
	 * element - DOM node to remove the cursor style from.
	 */
	removeCursors: function(element)
	{
		if (element.style != null)
		{
			element.style.cursor = '';
		}
		
		var children = element.childNodes;
		
		if (children != null)
		{
	        var childCount = children.length;
	        
	        for (var i = 0; i < childCount; i += 1)
	        {
	            mxUtils.removeCursors(children[i]);
	        }
	    }
	},

	/**
	 * Function: getCurrentStyle
	 * 
	 * Returns the current style of the specified element.
	 * 
	 * Parameters:
	 * 
	 * element - DOM node whose current style should be returned.
	 */
	getCurrentStyle: function(element)
	{
		return (element != null) ?
			window.getComputedStyle(element, '') :
			null;
	},
		
	/**
	 * Function: getCssFontFamily
	 * 
	 * Gets the CSS font family or families without quotes.
	 */
	getCssFontFamily: function(fontFamily)
	{
		if (typeof fontFamily === 'string')
		{
			var tokens = fontFamily.split(',');

			for (var i = 0; i < tokens.length; i++)
			{
				tokens[i] = mxUtils.trim(tokens[i]);

				if (tokens[i].charAt(0) == '"' && tokens[i].charAt(tokens[i].length - 1) == '"')
				{
					tokens[i] = tokens[i].substring(1, tokens[i].length - 1);
				}
			}

			fontFamily = tokens.join(', ');
		}

		return fontFamily;
	},

	/**
	 * Function: parseCssFontFamily
	 * 
	 * Parses the given CSS font family or families and returns a properly
	 * quoted and escaped font family list for use in CSS.
	 */
	parseCssFontFamily: function(fontFamily, htmlEntities)
	{
		if (typeof fontFamily === 'string')
		{
			var tokens = fontFamily.split(',');

			for (var i = 0; i < tokens.length; i++)
			{
				tokens[i] = mxUtils.trim(tokens[i]);
				var hasQuotes = tokens[i].length > 2 &&
					((tokens[i].charAt(tokens[i].length - 1) == '"' &&
					tokens[i].charAt(0) == '"') ||
					(tokens[i].charAt(tokens[i].length - 1) == '\'' &&
					tokens[i].charAt(0) == '\''));

				if (hasQuotes)
				{
					tokens[i] = tokens[i].substring(1, tokens[i].length - 1);
				}

				// Quotes are required if the family is not a valid unquoted CSS
				// identifier, eg. if it contains a space or a special character
				// such as * (see github.com/jgraph/drawio-desktop/issues/1604)
				var needsQuotes = hasQuotes ||
					!/^-?[A-Za-z_\u00A0-\uFFFF][\w\u00A0-\uFFFF-]*$/.test(tokens[i]);

				if (htmlEntities)
				{
					tokens[i] = mxUtils.htmlEntities(tokens[i]);
				}

				if (needsQuotes)
				{
					tokens[i] = "'" + tokens[i].replace(/'/g, "\\'") + "'";
				}
			}

			fontFamily = tokens.join(', ');
		}
		
		return fontFamily;
	},
	
	/**
	 * Function: parseCssNumber
	 * 
	 * Parses the given CSS numeric value adding handling for the values thin,
	 * medium and thick (2, 4 and 6).
	 */
	parseCssNumber: function(value)
	{
		if (value == 'thin')
		{
			value = '2';
		}
		else if (value == 'medium')
		{
			value = '4';
		}
		else if (value == 'thick')
		{
			value = '6';
		}
		
		value = parseFloat(value);
		
		if (isNaN(value))
		{
			value = 0;
		}

		return value;
	},

	/**
	 * Function: parseCssSpacing
	 *
	 * Parses the given CSS-style spacing shorthand of 1-4 space-separated
	 * numbers (top, right, bottom, left with the usual CSS shorthand
	 * expansion) and returns an object with top, right, bottom and left
	 * set to the resolved non-negative numbers, or null if the value is
	 * null, cannot be parsed or resolves to zero on all sides.
	 */
	parseCssSpacing: function(value)
	{
		var result = null;

		if (value != null && value !== '')
		{
			var tokens = String(value).split(/\s+/);
			var values = [];

			for (var i = 0; i < tokens.length && values.length < 4; i++)
			{
				if (tokens[i].length > 0)
				{
					var v = parseFloat(tokens[i]);
					values.push((isFinite(v)) ? Math.max(0, v) : 0);
				}
			}

			if (values.length > 0)
			{
				var top = values[0];
				var right = (values.length > 1) ? values[1] : top;
				var bottom = (values.length > 2) ? values[2] : top;
				var left = (values.length > 3) ? values[3] : right;

				if (top > 0 || right > 0 || bottom > 0 || left > 0)
				{
					result = {top: top, right: right, bottom: bottom, left: left};
				}
			}
		}

		return result;
	},

	/**
	 * Function: setPrefixedStyle
	 * 
	 * Adds the given style with the standard name and an optional vendor prefix for the current
	 * browser.
	 * 
	 * (code)
	 * mxUtils.setPrefixedStyle(node.style, 'transformOrigin', '0% 0%');
	 * (end)
	 */
	setPrefixedStyle: function()
	{
		var prefix = null;
		
		if (mxClient.IS_OT)
		{
			prefix = 'O';
		}
		else if (mxClient.IS_SF || mxClient.IS_GC)
		{
			prefix = 'Webkit';
		}
		else if (mxClient.IS_MT)
		{
			prefix = 'Moz';
		}
		return function(style, name, value)
		{
			style[name] = value;
			
			if (prefix != null && name.length > 0)
			{
				name = prefix + name.substring(0, 1).toUpperCase() + name.substring(1);
				style[name] = value;
			}
		};
	}(),
	
	/**
	 * Function: hasScrollbars
	 * 
	 * Returns true if the overflow CSS property of the given node is either
	 * scroll or auto.
	 * 
	 * Parameters:
	 * 
	 * node - DOM node whose style should be checked for scrollbars.
	 */
	hasScrollbars: function(node)
	{
		var style = mxUtils.getCurrentStyle(node);

		return style != null && (style.overflow == 'scroll' || style.overflow == 'auto');
	},
	
	/**
	 * Function: bind
	 * 
	 * Returns a wrapper function that locks the execution scope of the given
	 * function to the specified scope. Inside funct, the "this" keyword
	 * becomes a reference to that scope.
	 */
	bind: function(scope, funct)
	{
		return function()
		{
			return funct.apply(scope, arguments);
		};
	},
	
	/**
	 * Function: eval
	 * 
	 * Evaluates the given expression using eval and returns the JavaScript
	 * object that represents the expression result. Supports evaluation of
	 * expressions that define functions and returns the function object for
	 * these expressions.
	 * 
	 * Parameters:
	 * 
	 * expr - A string that represents a JavaScript expression.
	 */
	eval: function(expr)
	{
		var result = null;

		if (expr.indexOf('function') >= 0)
		{
			try
			{
				eval('var _mxJavaScriptExpression='+expr);
				result = _mxJavaScriptExpression;
				// TODO: Use delete here?
				_mxJavaScriptExpression = null;
			}
			catch (e)
			{
				mxLog.warn(e.message + ' while evaluating ' + expr);
			}
		}
		else
		{
			try
			{
				result = eval(expr);
			}
			catch (e)
			{
				mxLog.warn(e.message + ' while evaluating ' + expr);
			}
		}
		
		return result;
	},
	
	/**
	 * Function: findNode
	 * 
	 * Returns the first node where attr equals value.
	 * This implementation does not use XPath.
	 */
	findNode: function(node, attr, value)
	{
		if (node.nodeType == mxConstants.NODETYPE_ELEMENT)
		{
			var tmp = node.getAttribute(attr);
	
			if (tmp != null && tmp == value)
			{
				return node;
			}
		}
		
		node = node.firstChild;
		
		while (node != null)
		{
			var result = mxUtils.findNode(node, attr, value);
			
			if (result != null)
			{
				return result;
			}
			
			node = node.nextSibling;
		}
		
		return null;
	},

	/**
	 * Function: getFunctionName
	 * 
	 * Returns the name for the given function.
	 * 
	 * Parameters:
	 * 
	 * f - JavaScript object that represents a function.
	 */
	getFunctionName: function(f)
	{
		var str = null;

		if (f != null)
		{
			if (f.name != null)
			{
				str = f.name;
			}
			else
			{
				str = mxUtils.trim(f.toString());
				
				if (/^function\s/.test(str))
				{
					str = mxUtils.ltrim(str.substring(9));
					var idx2 = str.indexOf('(');
					
					if (idx2 > 0)
					{
						str = str.substring(0, idx2);
					}
				}
			}
		}
		
		return str;
	},

	/**
	 * Function: indexOf
	 * 
	 * Returns the index of obj in array or -1 if the array does not contain
	 * the given object.
	 * 
	 * Parameters:
	 * 
	 * array - Array to check for the given obj.
	 * obj - Object to find in the given array.
	 */
	indexOf: function(array, obj)
	{
		if (array != null && obj != null)
		{
			for (var i = 0; i < array.length; i++)
			{
				if (array[i] == obj)
				{
					return i;
				}
			}
		}
		
		return -1;
	},

	/**
	 * Function: lastIndexOf
	 * 
	 * Returns the last index of obj in array or -1 if the array does not contain
	 * the given object.
	 * 
	 * Parameters:
	 * 
	 * array - Array to check for the given obj.
	 * obj - Object to find in the given array.
	 */
	lastIndexOf: function(array, obj)
	{
		if (array != null && obj != null)
		{
			for (var i = array.length - 1; i >= 0; i--)
			{
				if (array[i] == obj)
				{
					return i;
				}
			}
		}
		
		return -1;
	},

	/**
	 * Function: forEach
	 * 
	 * Calls the given function for each element of the given array and returns
	 * the array.
	 * 
	 * Parameters:
	 * 
	 * array - Array that contains the elements.
	 * fn - Function to be called for each object.
	 */
	forEach: function(array, fn)
	{
		if (array != null && fn != null)
		{
			for (var i = 0; i < array.length; i++)
			{
				fn(array[i]);
			}
		}
		
		return array;
	},

	/**
	 * Function: remove
	 * 
	 * Removes all occurrences of the given object in the given array or
	 * object. If there are multiple occurrences of the object, be they
	 * associative or as an array entry, all occurrences are removed from
	 * the array or deleted from the object. By removing the object from
	 * the array, all elements following the removed element are shifted
	 * by one step towards the beginning of the array.
	 * 
	 * The length of arrays is not modified inside this function.
	 * 
	 * Parameters:
	 * 
	 * obj - Object to find in the given array.
	 * array - Array to check for the given obj.
	 */
	remove: function(obj, array)
	{
		var result = null;
		
		if (typeof(array) == 'object')
		{
			var index = mxUtils.indexOf(array, obj);
			
			while (index >= 0)
			{
				array.splice(index, 1);
				result = obj;
				index = mxUtils.indexOf(array, obj);
			}
		}

		for (var key in array)
		{
			if (array[key] == obj)
			{
				delete array[key];
				result = obj;
			}
		}
		
		return result;
	},
	
	/**
	 * Function: addItems
	 * 
	 * Adds all items from the given array to the given array.
	 * If an item is an array, then its members are added.
	 * 
	 * Parameters:
	 * 
	 * to - Array to add the items to.
	 * from - Array to add the items from.
	 */
	addItems: function(to, from)
	{
		for (var i = 0; i < from.length; i++)
		{
			if (from[i] != null)
			{
				if (from[i].constructor == Array)
				{
					mxUtils.addItems(to, from[i]);
				}
				else if (mxUtils.indexOf(to, from[i]) < 0)
				{
					to.push(from[i]);
				}
			}
		}
		
		return to;
	},
	
	/**
	 * Function: isNode
	 * 
	 * Returns true if the given value is an XML node with the node name
	 * and if the optional attribute has the specified value.
	 * 
	 * This implementation assumes that the given value is a DOM node if the
	 * nodeType property is numeric, that is, if isNaN returns false for
	 * value.nodeType.
	 * 
	 * Parameters:
	 * 
	 * value - Object that should be examined as a node.
	 * nodeName - String that specifies the node name.
	 * attributeName - Optional attribute name to check.
	 * attributeValue - Optional attribute value to check.
	 */
	isNode: function(value, nodeName, attributeName, attributeValue)
	{
		if (value != null && value.constructor === Element && (nodeName == null ||
			value.nodeName.toLowerCase() == nodeName.toLowerCase()))
		{
			return attributeName == null ||
				value.getAttribute(attributeName) == attributeValue;
		}
		
		return false;
	},
	
	/**
	 * Function: isAncestorNode
	 * 
	 * Returns true if the given ancestor is an ancestor of the
	 * given DOM node in the DOM. This also returns true if the
	 * child is the ancestor.
	 * 
	 * Parameters:
	 * 
	 * ancestor - DOM node that represents the ancestor.
	 * child - DOM node that represents the child.
	 */
	isAncestorNode: function(ancestor, child)
	{
		var parent = child;
		
		while (parent != null)
		{
			if (parent == ancestor)
			{
				return true;
			}

			parent = parent.parentNode;
		}
		
		return false;
	},

	/**
	 * Function: visitNodes
	 * 
	 * Calls visitor for each child of the given node, recursively.
	 * 
	 * Parameters:
	 * 
	 * node - Parent DOM node to visit the children of.
	 * visitor - Function to be called for each child node.
	 */
	visitNodes: function(node, visitor)
	{
		if (node.nodeType == mxConstants.NODETYPE_ELEMENT)
		{
			visitor(node);
			node = node.firstChild;
			
			while (node != null)
			{
				mxUtils.visitNodes(node, visitor);
				node = node.nextSibling;
			}
		}
	},

	/**
	 * Function: getChildNodes
	 * 
	 * Returns an array of child nodes that are of the given node type.
	 * 
	 * Parameters:
	 * 
	 * node - Parent DOM node to return the children from.
	 * nodeType - Optional node type to return. Default is
	 * <mxConstants.NODETYPE_ELEMENT>.
	 */
	getChildNodes: function(node, nodeType)
	{
		nodeType = nodeType || mxConstants.NODETYPE_ELEMENT;
		
		var children = [];
		var tmp = node.firstChild;
		
		while (tmp != null)
		{
			if (tmp.nodeType == nodeType)
			{
				children.push(tmp);
			}
			
			tmp = tmp.nextSibling;
		}
		
		return children;
	},

	/**
	 * Function: getChildNodes
	 * 
	 * Removes all child nodes of the given node.
	 * 
	 * Parameters:
	 * 
	 * node - Parent DOM node to remove the children from.
	 */
	removeChildNodes: function(node)
	{
		while (node.lastChild != null)
		{
			node.removeChild(node.lastChild);
		}
	},

	/**
	 * Function: importNode
	 * 
	 * Cross browser implementation for document.importNode. Uses document.importNode
	 * in all browsers but IE, where the node is cloned by creating a new node and
	 * copying all attributes and children into it using importNode, recursively.
	 * 
	 * Parameters:
	 * 
	 * doc - Document to import the node into.
	 * node - Node to be imported.
	 * allChildren - If all children should be imported.
	 */
	importNode: function(doc, node, allChildren)
	{
		return doc.importNode(node, allChildren);
	},

	/**
	 * Function: importNodeImplementation
	 * 
	 * Full DOM API implementation for importNode without using importNode API call.
	 * 
	 * Parameters:
	 * 
	 * doc - Document to import the node into.
	 * node - Node to be imported.
	 * allChildren - If all children should be imported.
	 */
	importNodeImplementation: function(doc, node, allChildren)
	{
		switch (node.nodeType)
		{
			case 1: /* element */
			{
				var newNode = doc.createElement(node.nodeName);
				
				if (node.attributes && node.attributes.length > 0)
				{
					for (var i = 0; i < node.attributes.length; i++)
					{
						newNode.setAttribute(node.attributes[i].nodeName,
							node.getAttribute(node.attributes[i].nodeName));
					}	
				}
				
				if (allChildren && node.childNodes && node.childNodes.length > 0)
				{
					for (var i = 0; i < node.childNodes.length; i++)
					{
						newNode.appendChild(mxUtils.importNodeImplementation(doc, node.childNodes[i], allChildren));
					}
				}
				
				return newNode;
			}
			case 3: /* text */
		    case 4: /* cdata-section */
		    case 8: /* comment */
		    {
		    	return doc.createTextNode((node.nodeValue != null) ? node.nodeValue : node.value);
		    }
		};
	},

	/**
	 * Function: createXmlDocument
	 * 
	 * Returns a new, empty XML document.
	 */
	createXmlDocument: function()
	{
		var doc = null;
		
		if (document.implementation && document.implementation.createDocument)
		{
			doc = document.implementation.createDocument('', '', null);
		}
	 	
	 	return doc;
	},

	/**
	 * Function: parseXml
	 * 
	 * Parses the specified XML string into a new XML document and returns the
	 * new document.
	 * 
	 * Example:
	 * 
	 * (code)
	 * var doc = mxUtils.parseXml(
	 *   '<mxGraphModel><root><MyDiagram id="0"><mxCell/></MyDiagram>'+
	 *   '<MyLayer id="1"><mxCell parent="0" /></MyLayer><MyObject id="2">'+
	 *   '<mxCell style="strokeColor=blue;fillColor=red" parent="1" vertex="1">'+
	 *   '<mxGeometry x="10" y="10" width="80" height="30" as="geometry"/>'+
	 *   '</mxCell></MyObject></root></mxGraphModel>');
	 * (end)
	 * 
	 * Parameters:
	 * 
	 * xml - String that contains the XML data.
	 */
	parseXml: function(xml)
	{
		var parser = new DOMParser();

		var node = parser.parseFromString(xml, 'text/xml');

		var errors = (node != null) ? node.getElementsByTagName('parsererror') : null;

		if (errors != null && errors.length > 0)
		{
			// Retries with common encoding errors repaired
			node = parser.parseFromString(mxUtils.repairXml(xml), 'text/xml');
		}

		return node;
	},

	/**
	 * Variable: htmlEntityCodes
	 *
	 * Maps the names of all HTML 4 character entities, except the predefined
	 * XML entities, to their character codes. Used in <repairXml> to convert
	 * named HTML entities to character references.
	 */
	htmlEntityCodes: {'nbsp': 160, 'iexcl': 161, 'cent': 162, 'pound': 163,
		'curren': 164, 'yen': 165, 'brvbar': 166, 'sect': 167, 'uml': 168,
		'copy': 169, 'ordf': 170, 'laquo': 171, 'not': 172, 'shy': 173,
		'reg': 174, 'macr': 175, 'deg': 176, 'plusmn': 177, 'sup2': 178,
		'sup3': 179, 'acute': 180, 'micro': 181, 'para': 182, 'middot': 183,
		'cedil': 184, 'sup1': 185, 'ordm': 186, 'raquo': 187, 'frac14': 188,
		'frac12': 189, 'frac34': 190, 'iquest': 191, 'Agrave': 192,
		'Aacute': 193, 'Acirc': 194, 'Atilde': 195, 'Auml': 196, 'Aring': 197,
		'AElig': 198, 'Ccedil': 199, 'Egrave': 200, 'Eacute': 201,
		'Ecirc': 202, 'Euml': 203, 'Igrave': 204, 'Iacute': 205, 'Icirc': 206,
		'Iuml': 207, 'ETH': 208, 'Ntilde': 209, 'Ograve': 210, 'Oacute': 211,
		'Ocirc': 212, 'Otilde': 213, 'Ouml': 214, 'times': 215, 'Oslash': 216,
		'Ugrave': 217, 'Uacute': 218, 'Ucirc': 219, 'Uuml': 220, 'Yacute': 221,
		'THORN': 222, 'szlig': 223, 'agrave': 224, 'aacute': 225, 'acirc': 226,
		'atilde': 227, 'auml': 228, 'aring': 229, 'aelig': 230, 'ccedil': 231,
		'egrave': 232, 'eacute': 233, 'ecirc': 234, 'euml': 235, 'igrave': 236,
		'iacute': 237, 'icirc': 238, 'iuml': 239, 'eth': 240, 'ntilde': 241,
		'ograve': 242, 'oacute': 243, 'ocirc': 244, 'otilde': 245, 'ouml': 246,
		'divide': 247, 'oslash': 248, 'ugrave': 249, 'uacute': 250,
		'ucirc': 251, 'uuml': 252, 'yacute': 253, 'thorn': 254, 'yuml': 255,
		'OElig': 338, 'oelig': 339, 'Scaron': 352, 'scaron': 353, 'Yuml': 376,
		'fnof': 402, 'circ': 710, 'tilde': 732, 'Alpha': 913, 'Beta': 914,
		'Gamma': 915, 'Delta': 916, 'Epsilon': 917, 'Zeta': 918, 'Eta': 919,
		'Theta': 920, 'Iota': 921, 'Kappa': 922, 'Lambda': 923, 'Mu': 924,
		'Nu': 925, 'Xi': 926, 'Omicron': 927, 'Pi': 928, 'Rho': 929,
		'Sigma': 931, 'Tau': 932, 'Upsilon': 933, 'Phi': 934, 'Chi': 935,
		'Psi': 936, 'Omega': 937, 'alpha': 945, 'beta': 946, 'gamma': 947,
		'delta': 948, 'epsilon': 949, 'zeta': 950, 'eta': 951, 'theta': 952,
		'iota': 953, 'kappa': 954, 'lambda': 955, 'mu': 956, 'nu': 957,
		'xi': 958, 'omicron': 959, 'pi': 960, 'rho': 961, 'sigmaf': 962,
		'sigma': 963, 'tau': 964, 'upsilon': 965, 'phi': 966, 'chi': 967,
		'psi': 968, 'omega': 969, 'thetasym': 977, 'upsih': 978, 'piv': 982,
		'ensp': 8194, 'emsp': 8195, 'thinsp': 8201, 'zwnj': 8204, 'zwj': 8205,
		'lrm': 8206, 'rlm': 8207, 'ndash': 8211, 'mdash': 8212, 'lsquo': 8216,
		'rsquo': 8217, 'sbquo': 8218, 'ldquo': 8220, 'rdquo': 8221,
		'bdquo': 8222, 'dagger': 8224, 'Dagger': 8225, 'bull': 8226,
		'hellip': 8230, 'permil': 8240, 'prime': 8242, 'Prime': 8243,
		'lsaquo': 8249, 'rsaquo': 8250, 'oline': 8254, 'frasl': 8260,
		'euro': 8364, 'image': 8465, 'weierp': 8472, 'real': 8476,
		'trade': 8482, 'alefsym': 8501, 'larr': 8592, 'uarr': 8593,
		'rarr': 8594, 'darr': 8595, 'harr': 8596, 'crarr': 8629, 'lArr': 8656,
		'uArr': 8657, 'rArr': 8658, 'dArr': 8659, 'hArr': 8660, 'forall': 8704,
		'part': 8706, 'exist': 8707, 'empty': 8709, 'nabla': 8711,
		'isin': 8712, 'notin': 8713, 'ni': 8715, 'prod': 8719, 'sum': 8721,
		'minus': 8722, 'lowast': 8727, 'radic': 8730, 'prop': 8733,
		'infin': 8734, 'ang': 8736, 'and': 8743, 'or': 8744, 'cap': 8745,
		'cup': 8746, 'int': 8747, 'there4': 8756, 'sim': 8764, 'cong': 8773,
		'asymp': 8776, 'ne': 8800, 'equiv': 8801, 'le': 8804, 'ge': 8805,
		'sub': 8834, 'sup': 8835, 'nsub': 8836, 'sube': 8838, 'supe': 8839,
		'oplus': 8853, 'otimes': 8855, 'perp': 8869, 'sdot': 8901,
		'lceil': 8968, 'rceil': 8969, 'lfloor': 8970, 'rfloor': 8971,
		'lang': 9001, 'rang': 9002, 'loz': 9674, 'spades': 9824, 'clubs': 9827,
		'hearts': 9829, 'diams': 9830},

	/**
	 * Function: repairXml
	 *
	 * Repairs common encoding errors in the given XML string for parsing in
	 * <parseXml>: Removes characters that are not allowed in XML, removes
	 * character references to such characters, converts named HTML entities
	 * (eg. &nbsp;) to character references and escapes ampersands that are
	 * not part of an entity or character reference. Character data in valid
	 * parts of the input, including CDATA sections, is not modified, so the
	 * result is identical to the input after parsing if the input contains
	 * no errors.
	 *
	 * Parameters:
	 *
	 * text - String that contains the XML data.
	 */
	repairXml: function(text)
	{
		text = mxUtils.zapGremlins(text);

		// Ignores the content of CDATA sections at odd indices
		var parts = text.split(/(<!\[CDATA\[[\s\S]*?\]\]>)/);

		for (var i = 0; i < parts.length; i += 2)
		{
			parts[i] = parts[i].replace(
				/&(?:#([0-9]+);|#[xX]([0-9a-fA-F]+);|([a-zA-Z][a-zA-Z0-9]*);)?/g,
				function(match, dec, hex, name)
			{
				if (dec != null || hex != null)
				{
					var code = (dec != null) ? parseInt(dec, 10) : parseInt(hex, 16);

					// Removes references to characters that are not allowed in XML
					return ((code >= 32 || code == 9 || code == 10 || code == 13) &&
						(code < 0xD800 || code > 0xDFFF) && code != 0xFFFE &&
						code != 0xFFFF && code <= 0x10FFFF) ? match : '';
				}
				else if (name != null)
				{
					// Keeps predefined XML entities
					if (name == 'amp' || name == 'lt' || name == 'gt' ||
						name == 'quot' || name == 'apos')
					{
						return match;
					}

					var code = mxUtils.htmlEntityCodes[name];

					// Converts known HTML entities to character references and
					// escapes unknown entities to appear as literal text
					return (code != null) ? '&#' + code + ';' : '&amp;' + name + ';';
				}

				// Escapes ampersands that are not part of an entity
				return '&amp;';
			});
		}

		return parts.join('');
	},

	/**
	 * Function: getSvgDefs
	 * 
	 * Get or create the defs section in the given SVG element.
	 */
	getSvgDefs: function(svgRoot)
	{
		var doc = svgRoot.ownerDocument;
		var defs = svgRoot.getElementsByTagName('defs');
		var defsElt = null;
		
		if (defs.length == 0 || defs[0].parentNode != svgRoot)
		{
			defsElt = (doc.createElementNS != null) ?
				doc.createElementNS(mxConstants.NS_SVG, 'defs') :
				doc.createElement('defs');
			
			if (svgRoot.firstChild != null)
			{
				svgRoot.insertBefore(defsElt, svgRoot.firstChild);
			}
			else
			{
				svgRoot.appendChild(defsElt);
			}
		}
		else
		{
			defsElt = defs[0];
		}
	
		return defsElt;
	},

	/**
	 * Function: clearSelection
	 * 
	 * Clears the current selection in the page.
	 */
	clearSelection: function()
	{
		if (document.selection)
		{
			return function()
			{
				document.selection.empty();
			};
		}
		else if (window.getSelection)
		{
			return function()
			{
				if (window.getSelection().empty)
				{
					window.getSelection().empty();
				}
				else if (window.getSelection().removeAllRanges)
				{
					window.getSelection().removeAllRanges();
				}
			};
		}
		else
		{
			return function() { };
		}
	}(),

	/**
	 * Function: removeWhitespace
	 * 
	 * Removes the sibling text nodes for the given node that only consists
	 * of tabs, newlines and spaces.
	 * 
	 * Parameters:
	 * 
	 * node - DOM node whose siblings should be removed.
	 * before - Optional boolean that specifies the direction of the traversal.
	 */
	removeWhitespace: function(node, before)
	{
		var tmp = (before) ? node.previousSibling : node.nextSibling;
		
		while (tmp != null && tmp.nodeType == mxConstants.NODETYPE_TEXT)
		{
			var next = (before) ? tmp.previousSibling : tmp.nextSibling;
			var text = mxUtils.getTextContent(tmp);
			
			if (mxUtils.trim(text).length == 0)
			{
				tmp.parentNode.removeChild(tmp);
			}
			
			tmp = next;
		}
	},
	
	/**
	 * Function: htmlEntities
	 * 
	 * Replaces characters (less than, greater than, newlines and quotes) with
	 * their HTML entities in the given string and returns the result.
	 * 
	 * Parameters:
	 * 
	 * s - String that contains the characters to be converted.
	 * newline - If newlines should be replaced. Default is true.
	 * quotes - If single and double quotes should be replaced.
	 * Default is true.
	 * tab - If tabs should be replaced with &#x9;. Default is true.
	 */
	htmlEntities: function(s, newline, quotes, tab)
	{
		s = String((s != null) ? s : '');
		
		s = s.replace(/&/g,'&amp;'); // 38 26
		s = s.replace(/</g,'&lt;'); // 60 3C
		s = s.replace(/>/g,'&gt;'); // 62 3E

		if (quotes == null || quotes)
		{
			s = s.replace(/"/g,'&quot;'); // 34 22
			s = s.replace(/\'/g,'&#39;'); // 39 27
		}

		if (newline == null || newline)
		{
			s = s.replace(/\n/g, '&#xa;');
		}

		if (tab == null || tab)
		{
			s = s.replace(/\t/g, '&#x9;');
		}
		
		return s;
	},
	
	/**
	 * Function: decodeHtml
	 * 
	 * Replaces HTML entities with the corresponding characters in the given html string.
	 * 
	 * Parameters:
	 * html - String that contains the HTML entities to be decoded.
	 */
	decodeHtml: function(html)
	{
		var txt = document.createElement("textarea");
		txt.innerHTML = html;
		return txt.value;
	},

	/**
	 * Function: safeDecodeURIComponent
	 *
	 * Returns the given URI component decoded via decodeURIComponent, or
	 * unchanged if it is not a valid encoding, eg. if it contains a raw
	 * percent sign. Used for values that are stored URI encoded but may
	 * have been edited directly or predate the encoding.
	 *
	 * Parameters:
	 *
	 * value - String that contains the URI component to be decoded.
	 */
	safeDecodeURIComponent: function(value)
	{
		try
		{
			return decodeURIComponent(value);
		}
		catch (e)
		{
			return value;
		}
	},

	/**
	 * Function: getXml
	 * 
	 * Returns the XML content of the specified node. For Internet Explorer,
	 * all \r\n\t[\t]* are removed from the XML string and the remaining \r\n
	 * are replaced by \n. All \n are then replaced with linefeed, or &#xa; if
	 * no linefeed is defined.
	 * 
	 * Parameters:
	 * 
	 * node - DOM node to return the XML for.
	 * linefeed - Optional string that linefeeds are converted into. Default is
	 * &#xa;
	 */
	getXml: function(node, linefeed)
	{
		// Removes characters that are not allowed in XML but are
		// serialized without escaping and would break parsing
		var xml = mxUtils.zapGremlins(new XMLSerializer().serializeToString(node));

		// Replaces linefeeds with HTML Entities.
		linefeed = linefeed || '&#xa;';
		xml = xml.replace(/\n/g, linefeed);

		return xml;
	},
	
	/**
	 * Function: getPrettyXML
	 * 
	 * Returns a pretty printed string that represents the XML tree for the
	 * given node. This method should only be used to print XML for reading,
	 * use <getXml> instead to obtain a string for processing.
	 * 
	 * Parameters:
	 * 
	 * node - DOM node to return the XML for.
	 * tab - Optional string that specifies the indentation for one level.
	 * Default is two spaces.
	 * indent - Optional string that represents the current indentation.
	 * Default is an empty string.
	 * newline - Option string that represents a linefeed. Default is '\n'.
	 */
	getPrettyXml: function(node, tab, indent, newline, ns)
	{
		var result = [];
		
		if (node != null)
		{
			tab = (tab != null) ? tab : '  ';
			indent = (indent != null) ? indent : '';
			newline = (newline != null) ? newline : '\n';
			
			if (node.namespaceURI != null && node.namespaceURI != ns)
			{
				ns = node.namespaceURI;
				
				if (node.getAttribute('xmlns') == null)
				{
					node.setAttribute('xmlns', node.namespaceURI);
				}
			}
			
			if (node.nodeType == mxConstants.NODETYPE_DOCUMENT)
			{
				result.push(mxUtils.getPrettyXml(node.documentElement, tab, indent, newline, ns));
			}
			else if (node.nodeType == mxConstants.NODETYPE_DOCUMENT_FRAGMENT)
			{
				var tmp = node.firstChild;
				
				if (tmp != null)
				{
					while (tmp != null)
					{
						result.push(mxUtils.getPrettyXml(tmp, tab, indent, newline, ns));
						tmp = tmp.nextSibling;
					}
				}
			}
			else if (node.nodeType == mxConstants.NODETYPE_COMMENT)
			{
				var value = mxUtils.zapGremlins(mxUtils.getTextContent(node));

				if (value.length > 0)
				{
					result.push(indent + '<!--' + value + '-->' + newline);
				}
			}
			else if (node.nodeType == mxConstants.NODETYPE_TEXT)
			{
				var value = mxUtils.zapGremlins(mxUtils.trim(mxUtils.getTextContent(node)));

				if (value.length > 0)
				{
					result.push(indent + mxUtils.htmlEntities(value, false, false) + newline);
				}
			}
			else if (node.nodeType == mxConstants.NODETYPE_CDATA)
			{
				var value = mxUtils.zapGremlins(mxUtils.getTextContent(node));

				if (value.length > 0)
				{
					result.push(indent + '<![CDATA[' + value + ']]>' + newline);
				}
			}
			else
			{
				result.push(indent + '<' + node.nodeName);

				// Creates the string with the node attributes
				// and converts all HTML entities in the values
				var attrs = node.attributes;

				if (attrs != null)
				{
					for (var i = 0; i < attrs.length; i++)
					{
						var val = mxUtils.htmlEntities(mxUtils.zapGremlins(
							attrs[i].value)).replace(/\r/g, '&#xd;');
						result.push(' ' + attrs[i].nodeName + '="' + val + '"');
					}
				}

				// Recursively creates the XML string for each child
				// node and appends it here with an indentation
				var tmp = node.firstChild;
				
				if (tmp != null)
				{
					result.push('>' + newline);
					
					while (tmp != null)
					{
						result.push(mxUtils.getPrettyXml(tmp, tab, indent + tab, newline, ns));
						tmp = tmp.nextSibling;
					}
					
					result.push(indent + '</'+ node.nodeName + '>' + newline);
				}
				else
				{
					result.push(' />' + newline);
				}
			}
		}
		
		return result.join('');
	},
	
	/**
	 * Function: extractTextWithWhitespace
	 * 
	 * Returns the text content of the specified node.
	 * 
	 * Parameters:
	 * 
	 * elems - DOM nodes to return the text for.
	 */
	extractTextWithWhitespace: function(elems)
	{
	    // Known block elements for handling linefeeds (list is not complete)
		var blocks = ['BLOCKQUOTE', 'DIV', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'OL', 'P', 'PRE', 'TABLE', 'UL'];
		var ret = [];
		
		function doExtract(elts)
		{
			// Single break should be ignored
			if (elts.length == 1 && (elts[0].nodeName == 'BR' ||
				elts[0].innerHTML == '\n'))
			{
				return;
			}
			
		    for (var i = 0; i < elts.length; i++)
		    {
		        var elem = elts[i];

				// DIV with a br or linefeed forces a linefeed
				if (elem.nodeName == 'BR' || elem.innerHTML == '\n' ||
					((elts.length == 1 || i == 0) && (elem.nodeName == 'DIV' &&
					elem.innerHTML.toLowerCase() == '<br>')))
		    	{
	    			ret.push('\n');
		    	}
				else
				{
			        if (elem.nodeType === 3 || elem.nodeType === 4)
			        {
			        	if (elem.nodeValue.length > 0)
			        	{
			        		ret.push(elem.nodeValue);
			        	}
			        }
			        else if (elem.nodeType !== 8 && elem.childNodes.length > 0)
					{
						doExtract(elem.childNodes);
					}
			        
	        		if (i < elts.length - 1 && mxUtils.indexOf(blocks, elts[i + 1].nodeName) >= 0)
	        		{
	        			ret.push('\n');		
	        		}
				}
		    }
		};
		
		doExtract(elems);
	    
	    return ret.join('');
	},

	/**
	 * Function: replaceTrailingNewlines
	 * 
	 * Replaces each trailing newline with the given pattern.
	 */
	replaceTrailingNewlines: function(str, pattern)
	{
		// LATER: Check is this can be done with a regular expression
		var postfix = '';
		
		while (str.length > 0 && str.charAt(str.length - 1) == '\n')
		{
			str = str.substring(0, str.length - 1);
			postfix += pattern;
		}
		
		return str + postfix;
	},

	/**
	 * Function: getNodeValue
	 * 
	 * Returns the node value of the specified node and its
	 * text and cdata children as a string. The node values
	 * are trimmed and concatenated. Returns null if no value
	 * was found.
	 * 
	 * Parameters:
	 * 
	 * node - DOM node to return the node value for.
	 */
	getNodeValue: function(node)
	{
		node = node.firstChild;
		var result = [];

		while (node != null)
		{
			if ((node.nodeType == mxConstants.NODETYPE_TEXT ||
				node.nodeType == mxConstants.NODETYPE_CDATA) &&
				node.nodeValue != null)
			{
				result.push(mxUtils.trim(node.nodeValue));
			}

			node = node.nextSibling;
		}

		return (result.length > 0) ? result.join('') : '';
	},
	
	/**
	 * Function: getTextContent
	 * 
	 * Returns the text content of the specified node.
	 * 
	 * Parameters:
	 * 
	 * node - DOM node to return the text content for.
	 */
	getTextContent: function(node)
	{
		return (node != null) ? node[(node.textContent === undefined) ? 'text' : 'textContent'] : '';
	},
	
	/**
	 * Function: setTextContent
	 * 
	 * Sets the text content of the specified node.
	 * 
	 * Parameters:
	 * 
	 * node - DOM node to set the text content for.
	 * text - String that represents the text content.
	 */
	setTextContent: function(node, text)
	{
		if (node.innerText !== undefined)
		{
			node.innerText = text;
		}
		else
		{
			node[(node.textContent === undefined) ? 'text' : 'textContent'] = text;
		}
	},
	
	/**
	 * Function: getInnerHtml
	 * 
	 * Returns the inner HTML for the given node as a string or an empty string
	 * if no node was specified. The inner HTML is the text representing all
	 * children of the node, but not the node itself.
	 * 
	 * Parameters:
	 * 
	 * node - DOM node to return the inner HTML for.
	 */
	getInnerHtml: function(node)
	{
		if (node != null)
		{
			var serializer = new XMLSerializer();
			return serializer.serializeToString(node);
		}

		return '';
	},

	/**
	 * Function: getOuterHtml
	 * 
	 * Returns the outer HTML for the given node as a string or an empty
	 * string if no node was specified. The outer HTML is the text representing
	 * all children of the node including the node itself.
	 * 
	 * Parameters:
	 * 
	 * node - DOM node to return the outer HTML for.
	 */
	getOuterHtml: function(node)
	{
		if (node != null)
		{
			var serializer = new XMLSerializer();
			return serializer.serializeToString(node);
		}

		return '';
	},
	
	/**
	 * Function: write
	 * 
	 * Creates a text node for the given string and appends it to the given
	 * parent. Returns the text node.
	 * 
	 * Parameters:
	 * 
	 * parent - DOM node to append the text node to.
	 * text - String representing the text to be added.
	 */
	write: function(parent, text)
	{
		var doc = parent.ownerDocument;
		var node = doc.createTextNode(text);
		
		if (parent != null)
		{
			parent.appendChild(node);
		}
		
		return node;
	},
	
	/**
	 * Function: writeln
	 * 
	 * Creates a text node for the given string and appends it to the given
	 * parent with an additional linefeed. Returns the text node.
	 * 
	 * Parameters:
	 * 
	 * parent - DOM node to append the text node to.
	 * text - String representing the text to be added.
	 */
	writeln: function(parent, text)
	{
		var doc = parent.ownerDocument;
		var node = doc.createTextNode(text);
		
		if (parent != null)
		{
			parent.appendChild(node);
			parent.appendChild(document.createElement('br'));
		}
		
		return node;
	},
	
	/**
	 * Function: br
	 * 
	 * Appends a linebreak to the given parent and returns the linebreak.
	 * 
	 * Parameters:
	 * 
	 * parent - DOM node to append the linebreak to.
	 */
	br: function(parent, count)
	{
		count = count || 1;
		var br = null;
		
		for (var i = 0; i < count; i++)
		{
			if (parent != null)
			{
				br = parent.ownerDocument.createElement('br');
				parent.appendChild(br);
			}
		}
		
		return br;
	},
		
	/**
	 * Function: button
	 * 
	 * Returns a new button with the given level and function as an onclick
	 * event handler.
	 * 
	 * (code)
	 * document.body.appendChild(mxUtils.button('Test', function(evt)
	 * {
	 *   alert('Hello, World!');
	 * }));
	 * (end)
	 * 
	 * Parameters:
	 * 
	 * label - String that represents the label of the button.
	 * funct - Function to be called if the button is pressed.
	 * doc - Optional document to be used for creating the button. Default is the
	 * current document.
	 */
	button: function(label, funct, doc, className)
	{
		doc = (doc != null) ? doc : document;
		
		var button = doc.createElement('button');
		mxUtils.write(button, label);

		mxEvent.addListener(button, 'click', function(evt)
		{
			funct(evt);
		});

		if (className != null)
		{
			button.className = className;
		}
		
		return button;
	},
	
	/**
	 * Function: para
	 * 
	 * Appends a new paragraph with the given text to the specified parent and
	 * returns the paragraph.
	 * 
	 * Parameters:
	 * 
	 * parent - DOM node to append the text node to.
	 * text - String representing the text for the new paragraph.
	 */
	para: function(parent, text)
	{
		var p = document.createElement('p');
		mxUtils.write(p, text);

		if (parent != null)
		{
			parent.appendChild(p);
		}
		
		return p;
	},

	/**
	 * Function: addTransparentBackgroundFilter
	 * 
	 * Adds a transparent background to the filter of the given node. This
	 * background can be used in IE8 standards mode (native IE8 only) to pass
	 * events through the node.
	 */
	addTransparentBackgroundFilter: function(node)
	{
		node.style.filter += 'progid:DXImageTransform.Microsoft.AlphaImageLoader(src=\'' +
			mxClient.imageBasePath + '/transparent.gif\', sizingMethod=\'scale\')';
	},

	/**
	 * Function: linkAction
	 * 
	 * Adds a hyperlink to the specified parent that invokes action on the
	 * specified editor.
	 * 
	 * Parameters:
	 * 
	 * parent - DOM node to contain the new link.
	 * text - String that is used as the link label.
	 * editor - <mxEditor> that will execute the action.
	 * action - String that defines the name of the action to be executed.
	 * pad - Optional left-padding for the link. Default is 0.
	 */
	linkAction: function(parent, text, editor, action, pad)
	{
		return mxUtils.link(parent, text, function()
		{
			editor.execute(action);
		}, pad);
	},

	/**
	 * Function: linkInvoke
	 * 
	 * Adds a hyperlink to the specified parent that invokes the specified
	 * function on the editor passing along the specified argument. The
	 * function name is the name of a function of the editor instance,
	 * not an action name.
	 * 
	 * Parameters:
	 * 
	 * parent - DOM node to contain the new link.
	 * text - String that is used as the link label.
	 * editor - <mxEditor> instance to execute the function on.
	 * functName - String that represents the name of the function.
	 * arg - Object that represents the argument to the function.
	 * pad - Optional left-padding for the link. Default is 0.
	 */
	linkInvoke: function(parent, text, editor, functName, arg, pad)
	{
		return mxUtils.link(parent, text, function()
		{
			editor[functName](arg);
		}, pad);
	},
	
	/**
	 * Function: link
	 * 
	 * Adds a hyperlink to the specified parent and invokes the given function
	 * when the link is clicked.
	 * 
	 * Parameters:
	 * 
	 * parent - DOM node to contain the new link.
	 * text - String that is used as the link label.
	 * funct - Function to execute when the link is clicked.
	 * pad - Optional left-padding for the link. Default is 0.
	 */
	link: function(parent, text, funct, pad)
	{
		var a = document.createElement('span');
		
		a.style.color = 'blue';
		a.style.textDecoration = 'underline';
		a.style.cursor = 'pointer';
		
		if (pad != null)
		{
			a.style.paddingLeft = pad+'px';
		}
		
		mxEvent.addListener(a, 'click', funct);
		mxUtils.write(a, text);
		
		if (parent != null)
		{
			parent.appendChild(a);
		}
		
		return a;
	},

	/**
	 * Function: getDocumentSize
	 * 
	 * Returns the client size for the current document as an <mxRectangle>.
	 */
	getDocumentSize: function()
	{
		var b = document.body;
		var d = document.documentElement;
		
		try
		{
			return new mxRectangle(0, 0, b.clientWidth || d.clientWidth, Math.max(b.clientHeight || 0, d.clientHeight));
		}
		catch (e)
		{
			return new mxRectangle();
		}
	},
	
	/**
	 * Function: fit
	 * 
	 * Makes sure the given node is inside the visible area of the window. This
	 * is done by setting the left and top in the style. 
	 */
	fit: function(node, margin)
	{
		margin = margin || 0;
		var ds = mxUtils.getDocumentSize();
		var left = parseInt(node.offsetLeft);
		var width = parseInt(node.offsetWidth);
			
		var offset = mxUtils.getDocumentScrollOrigin(node.ownerDocument);
		var sl = offset.x;
		var st = offset.y;
		var right = sl + ds.width - margin;
		
		if (left + width > right)
		{
			node.style.left = Math.max(sl + margin, right - width) + 'px';
		}
		
		var top = parseInt(node.offsetTop);
		var height = parseInt(node.offsetHeight);
		var bottom = st + ds.height - margin;
		
		if (top + height > bottom)
		{
			node.style.top = Math.max(st + margin, bottom - height) + 'px';
		}
	},

	/**
	 * Function: load
	 * 
	 * Loads the specified URL *synchronously* and returns the <mxXmlRequest>.
	 * Throws an exception if the file cannot be loaded. See <mxUtils.get> for
	 * an asynchronous implementation.
	 *
	 * Example:
	 * 
	 * (code)
	 * try
	 * {
	 *   var req = mxUtils.load(filename);
	 *   var root = req.getDocumentElement();
	 *   // Process XML DOM...
	 * }
	 * catch (ex)
	 * {
	 *   mxUtils.alert('Cannot load '+filename+': '+ex);
	 * }
	 * (end)
	 * 
	 * Parameters:
	 * 
	 * url - URL to get the data from.
	 */
	load: function(url)
	{
		var req = new mxXmlRequest(url, null, 'GET', false);
		req.send();
		
		return req;
	},

	/**
	 * Function: get
	 * 
	 * Loads the specified URL *asynchronously* and invokes the given functions
	 * depending on the request status. Returns the <mxXmlRequest> in use. Both
	 * functions take the <mxXmlRequest> as the only parameter. See
	 * <mxUtils.load> for a synchronous implementation.
	 *
	 * Example:
	 * 
	 * (code)
	 * mxUtils.get(url, function(req)
	 * {
	 *    var node = req.getDocumentElement();
	 *    // Process XML DOM...
	 * });
	 * (end)
	 * 
	 * So for example, to load a diagram into an existing graph model, the
	 * following code is used.
	 * 
	 * (code)
	 * mxUtils.get(url, function(req)
	 * {
	 *   var node = req.getDocumentElement();
	 *   var dec = new mxCodec(node.ownerDocument);
	 *   dec.decode(node, graph.getModel());
	 * });
	 * (end)
	 * 
	 * Parameters:
	 * 
	 * url - URL to get the data from.
	 * onload - Optional function to execute for a successful response.
	 * onerror - Optional function to execute on error.
	 * binary - Optional boolean parameter that specifies if the request is
	 * binary.
	 * timeout - Optional timeout in ms before calling ontimeout.
	 * ontimeout - Optional function to execute on timeout.
	 * headers - Optional with headers, eg. {'Authorization': 'token xyz'}
	 */
	get: function(url, onload, onerror, binary, timeout, ontimeout, headers)
	{
		var req = new mxXmlRequest(url, null, 'GET');
		var setRequestHeaders = req.setRequestHeaders;
		
		if (headers)
		{
			req.setRequestHeaders = function(request, params)
			{
				setRequestHeaders.apply(this, arguments);
				
				for (var key in headers)
				{
					request.setRequestHeader(key, headers[key]);
				}
			};
		}
		
		if (binary != null)
		{
			req.setBinary(binary);
		}
		
		req.send(onload, onerror, timeout, ontimeout);
		
		return req;
	},

	/**
	 * Function: getAll
	 * 
	 * Loads the URLs in the given array *asynchronously* and invokes the given function
	 * if all requests returned with a valid 2xx status. The error handler is invoked
	 * once on the first error or invalid response.
	 *
	 * Parameters:
	 * 
	 * urls - Array of URLs to be loaded.
	 * onload - Callback with array of <mxXmlRequests>.
	 * onerror - Optional function to execute on error.
	 */
	getAll: function(urls, onload, onerror)
	{
		var remain = urls.length;
		var result = [];
		var errors = 0;
		var err = function()
		{
			if (errors == 0 && onerror != null)
			{
				onerror();
			}

			errors++;
		};
		
		for (var i = 0; i < urls.length; i++)
		{
			(function(url, index)
			{
				mxUtils.get(url, function(req)
				{
					var status = req.getStatus();
					
					if (status < 200 || status > 299)
					{
						err();
					}
					else
					{
						result[index] = req;
						remain--;
						
						if (remain == 0)
						{
							onload(result);
						}
					}
				}, err);
			})(urls[i], i);
		}
		
		if (remain == 0)
		{
			onload(result);			
		}
	},
	
	/**
	 * Function: post
	 * 
	 * Posts the specified params to the given URL *asynchronously* and invokes
	 * the given functions depending on the request status. Returns the
	 * <mxXmlRequest> in use. Both functions take the <mxXmlRequest> as the
	 * only parameter. Make sure to use encodeURIComponent for the parameter
	 * values.
	 *
	 * Example:
	 * 
	 * (code)
	 * mxUtils.post(url, 'key=value', function(req)
	 * {
	 * 	mxUtils.alert('Ready: '+req.isReady()+' Status: '+req.getStatus());
	 *  // Process req.getDocumentElement() using DOM API if OK...
	 * });
	 * (end)
	 * 
	 * Parameters:
	 * 
	 * url - URL to get the data from.
	 * params - Parameters for the post request.
	 * onload - Optional function to execute for a successful response.
	 * onerror - Optional function to execute on error.
	 */
	post: function(url, params, onload, onerror)
	{
		return new mxXmlRequest(url, params).send(onload, onerror);
	},
	
	/**
	 * Function: submit
	 * 
	 * Submits the given parameters to the specified URL using
	 * <mxXmlRequest.simulate> and returns the <mxXmlRequest>.
	 * Make sure to use encodeURIComponent for the parameter
	 * values.
	 * 
	 * Parameters:
	 * 
	 * url - URL to get the data from.
	 * params - Parameters for the form.
	 * doc - Document to create the form in.
	 * target - Target to send the form result to.
	 */
	submit: function(url, params, doc, target)
	{
		return new mxXmlRequest(url, params).simulate(doc, target);
	},
	
	/**
	 * Function: loadInto
	 * 
	 * Loads the specified URL *asynchronously* into the specified document,
	 * invoking onload after the document has been loaded. This implementation
	 * does not use <mxXmlRequest>, but the document.load method.
	 * 
	 * Parameters:
	 * 
	 * url - URL to get the data from.
	 * doc - The document to load the URL into.
	 * onload - Function to execute when the URL has been loaded.
	 */
	loadInto: function(url, doc, onload)
	{
		doc.addEventListener('load', onload, false);
		doc.load(url);
	},
	
	/**
	 * Function: getValue
	 * 
	 * Returns the value for the given key in the given associative array or
	 * the given default value if the value is null.
	 * 
	 * Parameters:
	 * 
	 * array - Associative array that contains the value for the key.
	 * key - Key whose value should be returned.
	 * defaultValue - Value to be returned if the value for the given
	 * key is null.
	 */
	getValue: function(array, key, defaultValue)
	{
		var value = (array != null) ? array[key] : null;

		if (value == null)
		{
			value = defaultValue;			
		}
		
		return value;
	},

	/**
	 * Function: getColorValue
	 * 
	 * Returns the color value for the given key in the given associative array or
	 * the given default value if the value is null or 'default'.
	 * 
	 * Parameters:
	 * 
	 * array - Associative array that contains the value for the key.
	 * key - Key whose value should be returned.
	 * defaultValue - Value to be returned if the value for the given
	 * key is null.
	 */
	getColorValue: function(array, key, defaultValue)
	{
		var value = (array != null) ? array[key] : null;

		if (value == null || value == 'default')
		{
			value = defaultValue;
		}
		
		return value;
	},
	
	/**
	 * Function: getNumber
	 * 
	 * Returns the numeric value for the given key in the given associative
	 * array or the given default value (or 0) if the value is null. The value
	 * is converted to a numeric value using the Number function.
	 * 
	 * Parameters:
	 * 
	 * array - Associative array that contains the value for the key.
	 * key - Key whose value should be returned.
	 * defaultValue - Value to be returned if the value for the given
	 * key is null. Default is 0.
	 */
	getNumber: function(array, key, defaultValue)
	{
		var value = (array != null) ? array[key] : null;

		if (value == null)
		{
			value = defaultValue || 0;
		}
		
		return Number(value);
	},

	/**
	 * Function: compareNumbers
	 *
	 * Compares the given values as numbers, like a - b in a comparator of a
	 * sort, but consistently: values that are no numbers (NaN, also after the
	 * conversion of a string) are after all numbers and equal to each other,
	 * and equal infinities are equal. A comparator that returns NaN (a - b for
	 * these) makes the order of a sort depend on the engine, eg. Chrome sorts
	 * differently once the code is optimized.
	 *
	 * Parameters:
	 *
	 * a - First value to compare.
	 * b - Second value to compare.
	 */
	compareNumbers: function(a, b)
	{
		var x = Number(a), y = Number(b);
		var nx = isNaN(x), ny = isNaN(y);

		if (nx || ny)
		{
			return (nx ? 1 : 0) - (ny ? 1 : 0);
		}

		return (x < y) ? -1 : ((x > y) ? 1 : 0);
	},

	/**
	 * Function: parsePadding
	 *
	 * Parses a CSS-style padding value (1-4 space-separated numbers) into an
	 * object with n, e, s and w (top, right, bottom, left) number properties.
	 * Like CSS, one value applies to all four sides, two are vertical and
	 * horizontal, three are top, horizontal and bottom, and four are top,
	 * right, bottom and left (TRBL order, clockwise). The value is
	 * URI-decoded first: style values are URI-encoded when written from the
	 * properties panel, which turns the space separators into %20.
	 *
	 * Parameters:
	 *
	 * value - String or number containing 1-4 space-separated values.
	 */
	parsePadding: function(value)
	{
		var str = (value != null) ? String(value) : '';

		try
		{
			str = decodeURIComponent(str);
		}
		catch (e)
		{
			// keep str as-is
		}

		var parts = str.trim().split(/\s+/);
		var nums = parts.map(function(p)
		{
			var n = parseFloat(p);
			return isNaN(n) ? 0 : n;
		});

		if (nums.length === 1)
		{
			return {n: nums[0], e: nums[0], s: nums[0], w: nums[0]};
		}

		if (nums.length === 2)
		{
			return {n: nums[0], e: nums[1], s: nums[0], w: nums[1]};
		}

		if (nums.length === 3)
		{
			return {n: nums[0], e: nums[1], s: nums[2], w: nums[1]};
		}

		return {n: nums[0], e: nums[1], s: nums[2], w: nums[3]};
	},

	/**
	 * Function: isLightDarkColor
	 * 
	 * Returns true if the given color is a light-dark color.
	 */
	isLightDarkColor: function(color)
	{
		return typeof color === 'string' && mxUtils.ltrim(color).substring(0, 10) == 'light-dark';
	},

	/**
	 * Function: isVarColor
	 * 
	 * Returns true if the given color is a CSS var function.
	 */
	isVarColor: function(color)
	{
		return mxUtils.varColorRegex.test(color);
	},

	/**
	 * Function: isSystemColor
	 *
	 * Returns true if the given color is a CSS system color, eg. Canvas. The
	 * browser resolves these for the color scheme where they are used.
	 */
	isSystemColor: function(color)
	{
		return typeof color === 'string' && mxUtils.systemColorRegex.test(color);
	},

	/**
	 * Function: isVarOrSystemColor
	 *
	 * Returns true if the given color is a CSS var function or a system
	 * color. These are resolved by the browser, so they are not converted
	 * to hex values and are used as they are in both color schemes.
	 */
	isVarOrSystemColor: function(color)
	{
		return mxUtils.isVarColor(color) || mxUtils.isSystemColor(color);
	},

	/**
	 * Function: getInverseSystemColor
	 *
	 * Returns the inverse of the given system color or null if the color
	 * has no inverse system color. Canvas and CanvasText are the inverse of
	 * each other.
	 */
	getInverseSystemColor: function(color)
	{
		var name = (typeof color === 'string') ? mxUtils.trim(color).toLowerCase() : null;

		return (name == 'canvas') ? 'CanvasText' :
			((name == 'canvastext') ? 'Canvas' : null);
	},

	/**
	 * Function: hasResourceReference
	 *
	 * Returns true if the given color contains url() or src(), which load
	 * paint servers in fill and stroke and filters in drop-shadow(), or a
	 * backslash, which can escape these in CSS. Colors come from styles,
	 * which may be untrusted, and are used in SVG attributes and CSS.
	 */
	hasResourceReference: function(color)
	{
		return typeof color === 'string' && /url\(|src\(|\\/i.test(color);
	},

	/**
	 * Function: isHexColor
	 * 
	 * Returns true if the given color is a hex color.
	 */
	isHexColor: function(color)
	{
		return mxUtils.hexColorRegex.test(color);
	},

	/**
	 * Function: isRgbColor
	 * 
	 * Returns true if the given color is a RGB color.
	 */
	isRgbColor: function(color)
	{
		return mxUtils.rgbaColorRegex.test(color);
	},

	/**
	 * Function: isValidColor
	 * 
	 * Returns true if the given color is a RGB, hex or valid named color.
	 */
	isValidColor: function(color)
	{
		if (color == null)
		{
			return false;
		}
		else
		{
			color = String(color).replace(/\s/g, '');

			if (color.toLowerCase() == mxUtils.normalizedValidInvalidColor)
			{
				return true;
			}
			else if (mxUtils.canvasContext == null)
			{
				// Uses the CSS parser if the browser provides no 2D context,
				// without the keywords and functions that the canvas rejects
				return /^(#[0-9a-f]+|(rgb|hsl)a?\([\w.,%\/+-]*\)|[a-z]+)$/i.test(color) &&
					!/^(transparent|inherit|initial|unset|revert)$/i.test(color) &&
					window.CSS != null && typeof CSS.supports === 'function' &&
					CSS.supports('color', color);
			}
			else
			{
				mxUtils.canvasContext.fillStyle = mxUtils.validInvalidColor;
				mxUtils.canvasContext.fillStyle = color;

				return mxUtils.canvasContext.fillStyle != mxUtils.validInvalidColor;
			}
		}
	},

	/**
	 * Function: isDarkColor
	 * 
	 * Returns true if the given color is a dark color, eg. to determine if a
	 * light foreground improves visibility.
	 */
	isDarkColor: function(color)
	{
		var rgb = mxUtils.parseColor(color);
			
		if (rgb != null)
		{
			return rgb.a > 0.3 &&
				(0.213 * rgb.r +
				0.715 * rgb.g +
				0.072 * rgb.b < 128);
		}

		return false;
	},

	/**
	 * Function: parseLightDarkColor
	 * 
	 * Returns true if the given value is a valid color style string, that is,
	 * if it is of the form #XXXXXX, #XXX, rgb(X, Y, Z) or a light-dark color.
	 */
	parseLightDarkColor: function(color, defaultDarkColor, useLightColor)
	{
		var light = color;
		var dark = null;

		if (color != null)
		{
			var match = color.match(mxUtils.lightDarkColorRegex);
			
			if (match && match.length === 3)
			{
				light = mxUtils.trim(match[1]);
				dark = mxUtils.trim(match[2]);
			}
		}

		if (dark == null && (useLightColor ||
			mxUtils.isVarOrSystemColor(light)))
		{
			dark = light;
		}

		dark = (dark != null) ? dark : ((defaultDarkColor != null) ?
			defaultDarkColor : mxUtils.getInverseColor(light));
		
		return {light: light, dark: dark};
	},

	/**
	 * Function: getInverseColor
	 * 
	 * Creates the inverse color of the given color by inverting the RGB values
	 * and rotating the hue 180 degrees.
	 */
	getInverseColor: function(color, percentage, angle)
	{
		angle = (angle != null) ? angle : 180;
		percentage = (percentage != null) ? percentage : 93;
		
		var r = 0;
		var g = 0;
		var b = 0;
		var a = 1;

		if (color.toLowerCase() == 'transparent')
		{
			return color;
		}

		var inverse = mxUtils.getInverseSystemColor(color);

		if (inverse != null)
		{
			return inverse;
		}

		// Parses hex or rgb color
		var rgb = mxUtils.parseColor(color);

		if (rgb == null)
		{
			return color;
		}

		r = rgb.r;
		g = rgb.g;
		b = rgb.b;
		a = rgb.a;

		// Inverts colors
		function invert(num)
		{
			return Math.round((255 - num) * (percentage / 100) + num * (1 - percentage / 100));
		};

		r = invert(r);
		g = invert(g);
		b = invert(b);

		var matrix = [ // Just remember this is the identity matrix for
			1, 0, 0,   // Reds
			0, 1, 0,   // Greens
			0, 0, 1    // Blues
		];
		
		// Luminance coefficients
		var lumR = 0.2126;
		var lumG = 0.7152;
		var lumB = 0.0722;
		
		// Hue rotate coefficients
		var hueRotateR = 0.143;
		var hueRotateG = 0.140;
		var hueRotateB = 0.283;
		
		var cos = Math.cos(angle * Math.PI / 180);
		var sin = Math.sin(angle * Math.PI / 180);
		
		matrix[0] = lumR + (1 - lumR) * cos - lumR * sin;
		matrix[1] = lumG - lumG * cos - lumG * sin;
		matrix[2] = lumB - lumB * cos + (1 - lumB) * sin;
		
		matrix[3] = lumR - lumR * cos + hueRotateR * sin;
		matrix[4] = lumG + (1 - lumG) * cos + hueRotateG * sin;
		matrix[5] = lumB - lumB * cos - hueRotateB * sin;
		
		matrix[6] = lumR - lumR * cos - (1 - lumR) * sin;
		matrix[7] = lumG - lumG * cos + lumG * sin;
		matrix[8] = lumB + (1 - lumB) * cos + lumB * sin;
		
		function clamp(num)
		{
			return Math.round(Math.max(0, Math.min(255, num)));
		}
		
		var R = clamp(matrix[0] * r + matrix[1] * g + matrix[2] * b);
		var G = clamp(matrix[3] * r + matrix[4] * g + matrix[5] * b);
		var B = clamp(matrix[6] * r + matrix[7] * g + matrix[8] * b);

		return '#' + (1 << 24 | R << 16 | G << 8 | B).toString(16).slice(1) +
			(a < 1 ? ('0' + Math.round(a * 255).toString(16)).slice(-2) : '');
	},
	
	/**
	 * Function: addAlphaToColor
	 * 
	 * Adds the given transparency to the given color and returns the new color
	 * as an rgba string.
	 */
	addAlphaToColor: function(color, alpha, replaceExisting)
	{
		if (alpha != null && color != null &&
			color != 'transparent')
		{
			var rgb = mxUtils.parseColor(color);
			rgb.a = (replaceExisting) ? alpha : (rgb.a * alpha);
			color = 'rgba(' + rgb.r + ',' + rgb.g + ',' +
				rgb.b + ',' + rgb.a + ')';
		}

		return color;
	},

	/**
	 * Function: getLightDarkColor
	 * 
	 * Returns an object with light, dark and cssText properties for the
	 * given color. If the color is a single color value, the returned
	 * value will have an inverted color for the dark property.
	 */
	getLightDarkColor: function(color, alpha, defaultDarkColor, useLightColor)
	{
		var result = {light: 'transparent', dark: 'transparent', cssText: 'transparent'};

		if (color != null && color != mxConstants.NONE)
		{
			if (typeof color === 'string')
			{
				var ld = mxUtils.parseLightDarkColor(color, defaultDarkColor, useLightColor);
				result.light = mxUtils.addAlphaToColor(ld.light, alpha);
				result.dark = mxUtils.addAlphaToColor(ld.dark, alpha);

				if (!mxUtils.lightDarkColorSupported)
				{
					result.cssText = (!mxUtils.preferDarkColor) ? result.light : result.dark;
				}
				else
				{
					result.cssText = (result.light == result.dark) ? result.light :
						'light-dark(' + result.light + ', ' + result.dark + ')';
				}
			}
			else
			{
				result.light = color;
				result.dark = color;
				result.cssText = color;
			}
		}
		
		return result;
	},
	
	/**
	 * Function: getOtherSchemeColor
	 *
	 * Returns the given color of one side of a light-dark color for use on
	 * the other side. System colors are resolved in the color scheme where
	 * they are used, so Canvas and CanvasText are replaced with their
	 * inverse, also as the fallback of a CSS var function.
	 */
	getOtherSchemeColor: function(color)
	{
		var inverse = mxUtils.getInverseSystemColor(color);

		if (inverse != null)
		{
			return inverse;
		}

		var match = (typeof color === 'string') ?
			/^(var\([^,()]+,\s*)([a-zA-Z]+)(\s*\))$/.exec(color) : null;
		inverse = (match != null) ? mxUtils.getInverseSystemColor(match[2]) : null;

		return (inverse != null) ? match[1] + inverse + match[3] : color;
	},

	/**
	 * Function: invertLightDarkColor
	 *
	 * Inverts the given light dark color by swapping the light and dark
	 * colors (see getOtherSchemeColor).
	 */
	invertLightDarkColor: function(lightDarkColor)
	{
		var result = {};

		result.light = mxUtils.getOtherSchemeColor(lightDarkColor.dark);
		result.dark = mxUtils.getOtherSchemeColor(lightDarkColor.light);
		result.cssText = (result.light == result.dark) ? result.light :
			'light-dark(' + result.light + ', ' + result.dark + ')';

		return result;
	},
	
	/**
	 * Function: getColor
	 * 
	 * Returns the color value for the given key in the given associative
	 * array or the given default value if the value is null. If the value
	 * is <mxConstants.NONE> then null is returned.
	 * 
	 * Parameters:
	 * 
	 * array - Associative array that contains the value for the key.
	 * key - Key whose value should be returned.
	 * defaultValue - Value to be returned if the value for the given
	 * key is null. Default is null.
	 */
	getColor: function(array, key, defaultValue)
	{
		var value = (array != null) ? array[key] : null;

		if (value == null)
		{
			value = defaultValue;
		}
		else if (value == mxConstants.NONE)
		{
			value = null;
		}
		
		return value;
	},

	/**
	 * Function: isEmptyObject
	 * 
	 * Returns true if the given object has no properties.
	 * 
	 * Parameters:
	 * 
	 * obj - Object to be checked.
	 */
	isEmptyObject: function(obj)
	{
		for (var key in obj)
		{
			return false;
		}

		return true;
	},
	
	/**
	 * Function: clone
	 * 
	 * Recursively clones the specified object ignoring all fieldnames in the
	 * given array of transient fields. <mxObjectIdentity.FIELD_NAME> is always
	 * ignored by this function.
	 * 
	 * Parameters:
	 * 
	 * obj - Object to be cloned.
	 * transients - Optional array of strings representing the fieldname to be
	 * ignored.
	 * shallow - Optional boolean argument to specify if a shallow clone should
	 * be created, that is, one where all object references are not cloned or,
	 * in other words, one where only atomic (strings, numbers) values are
	 * cloned. Default is false.
	 */
	clone: function(obj, transients, shallow)
	{
		shallow = (shallow != null) ? shallow : false;
		var clone = null;
		
		if (obj != null && typeof(obj.constructor) == 'function')
		{
			if (obj.constructor === Element)
			{
				clone = obj.cloneNode((shallow != null) ? !shallow : false);
			}
			else
			{
				clone = new obj.constructor();
				
				for (var i in obj)
				{
					if (i != mxObjectIdentity.FIELD_NAME && (transients == null ||
						mxUtils.indexOf(transients, i) < 0))
					{
						if (!shallow && typeof(obj[i]) == 'object')
						{
							clone[i] = mxUtils.clone(obj[i]);
						}
						else
						{
							clone[i] = obj[i];
						}
					}
				}
			}
		}
		
	    return clone;
	},

	/**
	 * Function: equalPoints
	 * 
	 * Compares all mxPoints in the given lists.
	 * 
	 * Parameters:
	 * 
	 * a - Array of <mxPoints> to be compared.
	 * b - Array of <mxPoints> to be compared.
	 */
	equalPoints: function(a, b)
	{
		if ((a == null && b != null) || (a != null && b == null) ||
			(a != null && b != null && a.length != b.length))
		{
			return false;
		}
		else if (a != null && b != null)
		{
			for (var i = 0; i < a.length; i++)
			{
				if ((a[i] != null && b[i] == null) ||
					(a[i] == null && b[i] != null) ||
					(a[i] != null && b[i] != null &&
					(a[i].x != b[i].x || a[i].y != b[i].y)))
				{
					return false;
				}
			}
		}
		
		return true;
	},

	/**
	 * Function: equalEntries
	 * 
	 * Returns true if all properties of the given objects are equal. Values
	 * with NaN are equal to NaN and unequal to any other value.
	 * 
	 * Parameters:
	 * 
	 * a - First object to be compared.
	 * b - Second object to be compared.
	 */
	equalEntries: function(a, b)
	{
		// Counts keys in b to check if all values have been compared
		var count = 0;

		if ((a == null && b != null) || (a != null && b == null) ||
			(a != null && b != null && a.length != b.length))
		{
			return false;
		}
		else if (a != null && b != null)
		{
			for (var key in b)
			{
				count++;
			}
			
			for (var key in a)
			{
				count--
				
				if ((!mxUtils.isNaN(a[key]) || !mxUtils.isNaN(b[key])) && a[key] != b[key])
				{
					return false;
				}
			}
		}
		
		return count == 0;
	},
	
	/**
	 * Function: removeDuplicates
	 * 
	 * Removes all duplicates from the given array.
	 */
	removeDuplicates: function(arr)
	{
		var dict = new mxDictionary();
		var result = [];
		
		for (var i = 0; i < arr.length; i++)
		{
			if (!dict.get(arr[i]))
			{
				result.push(arr[i]);
				dict.put(arr[i], true);
			}
		}

		return result;
	},
	
	/**
	 * Function: isNaN
	 *
	 * Returns true if the given value is of type number and isNaN returns true.
	 */
	isNaN: function(value)
	{
		return typeof(value) == 'number' && isNaN(value);
	},
	
	/**
	 * Function: extend
	 *
	 * Assigns a copy of the superclass prototype to the subclass prototype.
	 * Note that this does not call the constructor of the superclass at this
	 * point, the superclass constructor should be called explicitely in the
	 * subclass constructor. Below is an example.
	 * 
	 * (code)
	 * MyGraph = function(container, model, renderHint, stylesheet)
	 * {
	 *   mxGraph.call(this, container, model, renderHint, stylesheet);
	 * }
	 * 
	 * mxUtils.extend(MyGraph, mxGraph);
	 * (end)
	 * 
	 * Parameters:
	 * 
	 * ctor - Constructor of the subclass.
	 * superCtor - Constructor of the superclass.
	 */
	extend: function(ctor, superCtor)
	{
		var f = function() {};
		f.prototype = superCtor.prototype;
		
		ctor.prototype = new f();
		ctor.prototype.constructor = ctor;
	},

	/**
	 * Function: toString
	 * 
	 * Returns a textual representation of the specified object.
	 * 
	 * Parameters:
	 * 
	 * obj - Object to return the string representation for.
	 */
	toString: function(obj)
	{
	    var output = '';
	    
	    for (var i in obj)
	    {
	    	try
	    	{
			    if (obj[i] == null)
			    {
		            output += i + ' = [null]\n';
			    }
			    else if (typeof(obj[i]) == 'function')
			    {
		            output += i + ' => [Function]\n';
		        }
		        else if (typeof(obj[i]) == 'object')
		        {
		        	var ctor = mxUtils.getFunctionName(obj[i].constructor); 
		            output += i + ' => [' + ctor + ']\n';
		        }
		        else
		        {
		            output += i + ' = ' + obj[i] + '\n';
		        }
	    	}
	    	catch (e)
	    	{
	    		output += i + '=' + e.message;
	    	}
	    }
	    
	    return output;
	},

	/**
	 * Function: toRadians
	 * 
	 * Converts the given degree to radians.
	 */
	toRadians: function(deg)
	{
		return Math.PI * deg / 180;
	},

	/**
	 * Function: toDegree
	 * 
	 * Converts the given radians to degree.
	 */
	toDegree: function(rad)
	{
		return rad * 180 / Math.PI;
	},
	
	/**
	 * Function: arcToCurves
	 * 
	 * Converts the given arc to a series of curves and returns their control
	 * and end points, 6 numbers per curve. As in SVG, an arc with identical
	 * end points is omitted and an arc with a zero radius is a straight line.
	 */
	arcToCurves: function(x0, y0, r1, r2, angle, largeArcFlag, sweepFlag, x, y)
	{
		x -= x0;
		y -= y0;

		if (x == 0 && y == 0)
		{
			return [];
		}
		else if (r1 == 0 || r2 == 0)
		{
			return [x0, y0, x + x0, y + y0, x + x0, y + y0];
		}
        
        var fS = sweepFlag;
        var psai = angle;
        r1 = Math.abs(r1);
        r2 = Math.abs(r2);
        var ctx = -x / 2;
        var cty = -y / 2;
        var cpsi = Math.cos(psai * Math.PI / 180);
        var spsi = Math.sin(psai * Math.PI / 180);
        var rxd = cpsi * ctx + spsi * cty;
        var ryd = -1 * spsi * ctx + cpsi * cty;
        var rxdd = rxd * rxd;
        var rydd = ryd * ryd;
        var r1x = r1 * r1;
        var r2y = r2 * r2;
        var lamda = rxdd / r1x + rydd / r2y;
        var sds;
        
        if (lamda > 1) 
        {
        	r1 = Math.sqrt(lamda) * r1;
        	r2 = Math.sqrt(lamda) * r2;
        	sds = 0;
        }  
        else
        {
        	var seif = 1;
            
        	if (largeArcFlag === fS) 
        	{
        		seif = -1;
        	}
            
        	// Clamps radicand to zero for radii that only just span the chord
        	// (eg. semicircles), where rounding errors can make it negative and
        	// the NaN would otherwise silently drop the arc (SVG spec F.6.6.2)
        	sds = seif * Math.sqrt(Math.max(0, (r1x * r2y - r1x * rydd - r2y * rxdd) / (r1x * rydd + r2y * rxdd)));
        }
        
        var txd = sds * r1 * ryd / r2;
        var tyd = -1 * sds * r2 * rxd / r1;
        var tx = cpsi * txd - spsi * tyd + x / 2;
        var ty = spsi * txd + cpsi * tyd + y / 2;
        var rad = Math.atan2((ryd - tyd) / r2, (rxd - txd) / r1) - Math.atan2(0, 1);
        var s1 = (rad >= 0) ? rad : 2 * Math.PI + rad;
        rad = Math.atan2((-ryd - tyd) / r2, (-rxd - txd) / r1) - Math.atan2((ryd - tyd) / r2, (rxd - txd) / r1);
        var dr = (rad >= 0) ? rad : 2 * Math.PI + rad;
        
        if (fS == 0 && dr > 0) 
        {
        	dr -= 2 * Math.PI;
        }
        else if (fS != 0 && dr < 0) 
        {
        	dr += 2 * Math.PI;
        }
        
        var sse = dr * 2 / Math.PI;
        var seg = Math.ceil(sse < 0 ? -1 * sse : sse);
        var segr = dr / seg;
        var t = 8/3 * Math.sin(segr / 4) * Math.sin(segr / 4) / Math.sin(segr / 2);
        var cpsir1 = cpsi * r1;
        var cpsir2 = cpsi * r2;
        var spsir1 = spsi * r1;
        var spsir2 = spsi * r2;
        var mc = Math.cos(s1);
        var ms = Math.sin(s1);
        var x2 = -t * (cpsir1 * ms + spsir2 * mc);
        var y2 = -t * (spsir1 * ms - cpsir2 * mc);
        var x3 = 0;
        var y3 = 0;

		var result = [];
        
        for (var n = 0; n < seg; ++n) 
        {
            s1 += segr;
            mc = Math.cos(s1);
            ms = Math.sin(s1);
            
            x3 = cpsir1 * mc - spsir2 * ms + tx;
            y3 = spsir1 * mc + cpsir2 * ms + ty;
            var dx = -t * (cpsir1 * ms + spsir2 * mc);
            var dy = -t * (spsir1 * ms - cpsir2 * mc);
            
            // CurveTo updates x0, y0 so need to restore it
            var index = n * 6;
            result[index] = Number(x2 + x0);
            result[index + 1] = Number(y2 + y0);
            result[index + 2] = Number(x3 - dx + x0);
            result[index + 3] = Number(y3 - dy + y0);
            result[index + 4] = Number(x3 + x0);
            result[index + 5] = Number(y3 + y0);
            
			x2 = x3 + dx;
            y2 = y3 + dy;
        }
        
        return result;
	},

	/**
	 * Function: getBoundingBox
	 * 
	 * Returns the bounding box for the rotated rectangle.
	 * 
	 * Parameters:
	 * 
	 * rect - <mxRectangle> to be rotated.
	 * angle - Number that represents the angle (in degrees).
	 * cx - Optional <mxPoint> that represents the rotation center. If no
	 * rotation center is given then the center of rect is used.
	 */
	getBoundingBox: function(rect, rotation, cx)
	{
        var result = null;

        if (rect != null && rotation != null && rotation != 0)
        {
            var rad = mxUtils.toRadians(rotation);
            var cos = Math.cos(rad);
            var sin = Math.sin(rad);

            cx = (cx != null) ? cx : new mxPoint(rect.x + rect.width / 2, rect.y + rect.height / 2);

            var p1 = new mxPoint(rect.x, rect.y);
            var p2 = new mxPoint(rect.x + rect.width, rect.y);
            var p3 = new mxPoint(p2.x, rect.y + rect.height);
            var p4 = new mxPoint(rect.x, p3.y);

            p1 = mxUtils.getRotatedPoint(p1, cos, sin, cx);
            p2 = mxUtils.getRotatedPoint(p2, cos, sin, cx);
            p3 = mxUtils.getRotatedPoint(p3, cos, sin, cx);
            p4 = mxUtils.getRotatedPoint(p4, cos, sin, cx);

            result = new mxRectangle(p1.x, p1.y, 0, 0);
            result.add(new mxRectangle(p2.x, p2.y, 0, 0));
            result.add(new mxRectangle(p3.x, p3.y, 0, 0));
            result.add(new mxRectangle(p4.x, p4.y, 0, 0));
        }

        return result;
	},

	/**
	 * Function: getRotatedPoint
	 * 
	 * Rotates the given point by the given cos and sin.
	 */
	getRotatedPoint: function(pt, cos, sin, c)
	{
		c = (c != null) ? c : new mxPoint();
		var x = pt.x - c.x;
		var y = pt.y - c.y;

		var x1 = x * cos - y * sin;
		var y1 = y * cos + x * sin;

		return new mxPoint(x1 + c.x, y1 + c.y);
	},
	
	/**
	 * Returns an integer mask of the port constraints of the given map
	 * @param dict the style map to determine the port constraints for
	 * @param defaultValue Default value to return if the key is undefined.
	 * @return the mask of port constraint directions
	 * 
	 * Parameters:
	 * 
	 * terminal - <mxCelState> that represents the terminal.
	 * edge - <mxCellState> that represents the edge.
	 * source - Boolean that specifies if the terminal is the source terminal.
	 * defaultValue - Default value to be returned.
	 */
	getPortConstraints: function(terminal, edge, source, defaultValue)
	{
		var value = mxUtils.getValue(terminal.style, mxConstants.STYLE_PORT_CONSTRAINT,
			mxUtils.getValue(edge.style, (source) ? mxConstants.STYLE_SOURCE_PORT_CONSTRAINT :
				mxConstants.STYLE_TARGET_PORT_CONSTRAINT, null));
		
		if (value == null)
		{
			return defaultValue;
		}
		else
		{
			var directions = value.toString();
			var returnValue = mxConstants.DIRECTION_MASK_NONE;
			var constraintRotationEnabled = mxUtils.getValue(terminal.style, mxConstants.STYLE_PORT_CONSTRAINT_ROTATION, 0);
			var rotation = 0;
			
			if (constraintRotationEnabled == 1)
			{
				rotation = mxUtils.getValue(terminal.style, mxConstants.STYLE_ROTATION, 0);
			}
			
			var quad = 0;

			if (rotation > 45)
			{
				quad = 1;
				
				if (rotation >= 135)
				{
					quad = 2;
				}
			}
			else if (rotation < -45)
			{
				quad = 3;
				
				if (rotation <= -135)
				{
					quad = 2;
				}
			}

			if (directions.indexOf(mxConstants.DIRECTION_NORTH) >= 0)
			{
				switch (quad)
				{
					case 0:
						returnValue |= mxConstants.DIRECTION_MASK_NORTH;
						break;
					case 1:
						returnValue |= mxConstants.DIRECTION_MASK_EAST;
						break;
					case 2:
						returnValue |= mxConstants.DIRECTION_MASK_SOUTH;
						break;
					case 3:
						returnValue |= mxConstants.DIRECTION_MASK_WEST;
						break;
				}
			}
			if (directions.indexOf(mxConstants.DIRECTION_WEST) >= 0)
			{
				switch (quad)
				{
					case 0:
						returnValue |= mxConstants.DIRECTION_MASK_WEST;
						break;
					case 1:
						returnValue |= mxConstants.DIRECTION_MASK_NORTH;
						break;
					case 2:
						returnValue |= mxConstants.DIRECTION_MASK_EAST;
						break;
					case 3:
						returnValue |= mxConstants.DIRECTION_MASK_SOUTH;
						break;
				}
			}
			if (directions.indexOf(mxConstants.DIRECTION_SOUTH) >= 0)
			{
				switch (quad)
				{
					case 0:
						returnValue |= mxConstants.DIRECTION_MASK_SOUTH;
						break;
					case 1:
						returnValue |= mxConstants.DIRECTION_MASK_WEST;
						break;
					case 2:
						returnValue |= mxConstants.DIRECTION_MASK_NORTH;
						break;
					case 3:
						returnValue |= mxConstants.DIRECTION_MASK_EAST;
						break;
				}
			}
			if (directions.indexOf(mxConstants.DIRECTION_EAST) >= 0)
			{
				switch (quad)
				{
					case 0:
						returnValue |= mxConstants.DIRECTION_MASK_EAST;
						break;
					case 1:
						returnValue |= mxConstants.DIRECTION_MASK_SOUTH;
						break;
					case 2:
						returnValue |= mxConstants.DIRECTION_MASK_WEST;
						break;
					case 3:
						returnValue |= mxConstants.DIRECTION_MASK_NORTH;
						break;
				}
			}

			return returnValue;
		}
	},
	
	/**
	 * Function: reversePortConstraints
	 * 
	 * Reverse the port constraint bitmask. For example, north | east
	 * becomes south | west
	 */
	reversePortConstraints: function(constraint)
	{
		var result = 0;
		
		result = (constraint & mxConstants.DIRECTION_MASK_WEST) << 3;
		result |= (constraint & mxConstants.DIRECTION_MASK_NORTH) << 1;
		result |= (constraint & mxConstants.DIRECTION_MASK_SOUTH) >> 1;
		result |= (constraint & mxConstants.DIRECTION_MASK_EAST) >> 3;
		
		return result;
	},
	
	/**
	 * Function: findNearestSegment
	 * 
	 * Finds the index of the nearest segment on the given cell state for
	 * the specified coordinate pair.
	 */
	findNearestSegment: function(state, x, y)
	{
		var index = -1;
		
		if (state.absolutePoints.length > 0)
		{
			var last = state.absolutePoints[0];
			var min = null;
			
			for (var i = 1; i < state.absolutePoints.length; i++)
			{
				var current = state.absolutePoints[i];
				var dist = mxUtils.ptSegDistSq(last.x, last.y,
					current.x, current.y, x, y);
				
				if (min == null || dist < min)
				{
					min = dist;
					index = i - 1;
				}

				last = current;
			}
		}
		
		return index;
	},

	/**
	 * Function: getDirectedBounds
	 * 
	 * Adds the given margins to the given rectangle and rotates and flips the
	 * rectangle according to the respective styles in style.
	 */
	getDirectedBounds: function (rect, m, style, flipH, flipV)
	{
		var d = mxUtils.getValue(style, mxConstants.STYLE_DIRECTION, mxConstants.DIRECTION_EAST);
		flipH = (flipH != null) ? flipH : mxUtils.getValue(style, mxConstants.STYLE_FLIPH, false);
		flipV = (flipV != null) ? flipV : mxUtils.getValue(style, mxConstants.STYLE_FLIPV, false);

		m.x = Math.round(Math.max(0, Math.min(rect.width, m.x)));
		m.y = Math.round(Math.max(0, Math.min(rect.height, m.y)));
		m.width = Math.round(Math.max(0, Math.min(rect.width, m.width)));
		m.height = Math.round(Math.max(0, Math.min(rect.height, m.height)));
		
		if ((flipV && (d == mxConstants.DIRECTION_SOUTH || d == mxConstants.DIRECTION_NORTH)) ||
			(flipH && (d == mxConstants.DIRECTION_EAST || d == mxConstants.DIRECTION_WEST)))
		{
			var tmp = m.x;
			m.x = m.width;
			m.width = tmp;
		}
			
		if ((flipH && (d == mxConstants.DIRECTION_SOUTH || d == mxConstants.DIRECTION_NORTH)) ||
			(flipV && (d == mxConstants.DIRECTION_EAST || d == mxConstants.DIRECTION_WEST)))
		{
			var tmp = m.y;
			m.y = m.height;
			m.height = tmp;
		}
		
		var m2 = mxRectangle.fromRectangle(m);
		
		if (d == mxConstants.DIRECTION_SOUTH)
		{
			m2.y = m.x;
			m2.x = m.height;
			m2.width = m.y;
			m2.height = m.width;
		}
		else if (d == mxConstants.DIRECTION_WEST)
		{
			m2.y = m.height;
			m2.x = m.width;
			m2.width = m.x;
			m2.height = m.y;
		}
		else if (d == mxConstants.DIRECTION_NORTH)
		{
			m2.y = m.width;
			m2.x = m.y;
			m2.width = m.height;
			m2.height = m.x;
		}
		
		return new mxRectangle(rect.x + m2.x, rect.y + m2.y, rect.width - m2.width - m2.x, rect.height - m2.height - m2.y);
	},

	/**
	 * Function: getPerimeterPoint
	 * 
	 * Returns the intersection between the polygon defined by the array of
	 * points and the line between center and point.
	 */
	getPerimeterPoint: function (pts, center, point)
	{
		var min = null;
		
		for (var i = 0; i < pts.length - 1; i++)
		{
			var pt = mxUtils.intersection(pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y,
				center.x, center.y, point.x, point.y);
			
			if (pt != null)
			{
				var dx = point.x - pt.x;
				var dy = point.y - pt.y;
				var ip = {p: pt, distSq: dy * dy + dx * dx};
				
				if (ip != null && (min == null || min.distSq > ip.distSq))
				{
					min = ip;
				}
			}
		}
		
		return (min != null) ? min.p : null;
	},

	/**
	 * Function: intersectsPoints
	 * 
	 * Returns true if the given rectangle intersects the given points.
	 * 
	 * Parameters:
	 * 
	 * bounds - <mxRectangle> that represents the rectangle.
	 * pts - Array of <mxPoints> that represents the points.
	 */
	intersectsPoints: function(bounds, pts)
	{
		for (var i = 0; i < pts.length - 1; i++)
		{
			if (mxUtils.rectangleIntersectsSegment(bounds, pts[i], pts[i + 1]))
			{
				return true;
			}
		}

		return false;
	},
	
	/**
	 * Function: rectangleIntersectsSegment
	 * 
	 * Returns true if the given rectangle intersects the given segment.
	 * 
	 * Parameters:
	 * 
	 * bounds - <mxRectangle> that represents the rectangle.
	 * p1 - <mxPoint> that represents the first point of the segment.
	 * p2 - <mxPoint> that represents the second point of the segment.
	 */
	rectangleIntersectsSegment: function(bounds, p1, p2)
	{
		var top = bounds.y;
		var left = bounds.x;
		var bottom = top + bounds.height;
		var right = left + bounds.width;
			
		// Find min and max X for the segment
		var minX = p1.x;
		var maxX = p2.x;
		
		if (p1.x > p2.x)
		{
		  minX = p2.x;
		  maxX = p1.x;
		}
		
		// Find the intersection of the segment's and rectangle's x-projections
		if (maxX > right)
		{
		  maxX = right;
		}
		
		if (minX < left)
		{
		  minX = left;
		}
		
		if (minX > maxX) // If their projections do not intersect return false
		{
		  return false;
		}
		
		// Find corresponding min and max Y for min and max X we found before
		var minY = p1.y;
		var maxY = p2.y;
		var dx = p2.x - p1.x;
		
		if (Math.abs(dx) > 0.0000001)
		{
		  var a = (p2.y - p1.y) / dx;
		  var b = p1.y - a * p1.x;
		  minY = a * minX + b;
		  maxY = a * maxX + b;
		}
		
		if (minY > maxY)
		{
		  var tmp = maxY;
		  maxY = minY;
		  minY = tmp;
		}
		
		// Find the intersection of the segment's and rectangle's y-projections
		if (maxY > bottom)
		{
		  maxY = bottom;
		}
		
		if (minY < top)
		{
		  minY = top;
		}
		
		if (minY > maxY) // If Y-projections do not intersect return false
		{
		  return false;
		}
		
		return true;
	},
	
	/**
	 * Function: contains
	 * 
	 * Returns true if the specified point (x, y) is contained in the given rectangle.
	 * 
	 * Parameters:
	 * 
	 * bounds - <mxRectangle> that represents the area.
	 * x - X-coordinate of the point.
	 * y - Y-coordinate of the point.
	 */
	contains: function(bounds, x, y)
	{
		return (bounds.x <= x && bounds.x + bounds.width >= x &&
				bounds.y <= y && bounds.y + bounds.height >= y);
	},

	/**
	 * Function: intersects
	 * 
	 * Returns true if the two rectangles intersect.
	 * 
	 * Parameters:
	 * 
	 * a - <mxRectangle> to be checked for intersection.
	 * b - <mxRectangle> to be checked for intersection.
	 * ignoreSize - Boolean to allow width/height of 0.
	 */
	intersects: function(a, b, ignoreSize)
	{
		var tw = a.width;
		var th = a.height;
		var rw = b.width;
		var rh = b.height;
		
		if (!ignoreSize &&
			(rw <= 0 || rh <= 0 ||
			tw <= 0 || th <= 0))
		{
		    return false;
		}
		
		var tx = a.x;
		var ty = a.y;
		var rx = b.x;
		var ry = b.y;
		
		rw += rx;
		rh += ry;
		tw += tx;
		th += ty;

		return ((rw < rx || rw > tx) &&
			(rh < ry || rh > ty) &&
			(tw < tx || tw > rx) &&
			(th < ty || th > ry));
	},

	/**
	 * Function: intersectsHotspot
	 * 
	 * Returns true if the state and the hotspot intersect.
	 * 
	 * Parameters:
	 * 
	 * state - <mxCellState>
	 * x - X-coordinate.
	 * y - Y-coordinate.
	 * hotspot - Optional size of the hostpot.
	 * min - Optional min size of the hostpot.
	 * max - Optional max size of the hostpot.
	 */
	intersectsHotspot: function(state, x, y, hotspot, min, max)
	{
		hotspot = (hotspot != null) ? hotspot : 1;
		min = (min != null) ? min : 0;
		max = (max != null) ? max : 0;
		
		if (hotspot > 0)
		{
			var cx = state.getCenterX();
			var cy = state.getCenterY();
			var w = state.width;
			var h = state.height;
			
			var start = mxUtils.getValue(state.style, mxConstants.STYLE_STARTSIZE) * state.view.scale;

			if (start > 0)
			{
				if (mxUtils.getValue(state.style, mxConstants.STYLE_HORIZONTAL, true))
				{
					cy = state.y + start / 2;
					h = start;
				}
				else
				{
					cx = state.x + start / 2;
					w = start;
				}
			}

			w = Math.max(min, w * hotspot);
			h = Math.max(min, h * hotspot);
			
			if (max > 0)
			{
				w = Math.min(w, max);
				h = Math.min(h, max);
			}
			
			var rect = new mxRectangle(cx - w / 2, cy - h / 2, w, h);
			var alpha = mxUtils.toRadians(mxUtils.getValue(state.style, mxConstants.STYLE_ROTATION) || 0);
			
			if (alpha != 0)
			{
				var cos = Math.cos(-alpha);
				var sin = Math.sin(-alpha);
				var cx = new mxPoint(state.getCenterX(), state.getCenterY());
				var pt = mxUtils.getRotatedPoint(new mxPoint(x, y), cos, sin, cx);
				x = pt.x;
				y = pt.y;
			}
			
			return mxUtils.contains(rect, x, y);			
		}
		
		return true;
	},

	/**
	 * Function: getOffset
	 * 
	 * Returns the offset for the specified container as an <mxPoint>. The
	 * offset is the distance from the top left corner of the container to the
	 * top left corner of the document.
	 * 
	 * Parameters:
	 * 
	 * container - DOM node to return the offset for.
	 * scollOffset - Optional boolean to add the scroll offset of the document.
	 * Default is false.
	 */
	getOffset: function(container, scrollOffset)
	{
		var offsetLeft = 0;
		var offsetTop = 0;

		if (!scrollOffset)
		{
			var offset = mxUtils.getDocumentScrollOrigin(container.ownerDocument);

			// Ignores document scroll origin for fixed elements. The styles
			// are only computed if the document is scrolled.
			if (offset.x != 0 || offset.y != 0)
			{
				var fixed = false;
				var node = container;
				var b = document.body;
				var d = document.documentElement;

				while (node != null && node != b && node != d && !fixed)
				{
					var style = mxUtils.getCurrentStyle(node);

					if (style != null)
					{
						fixed = style.position == 'fixed';
					}

					node = node.parentNode;
				}

				if (!fixed)
				{
					offsetLeft += offset.x;
					offsetTop += offset.y;
				}
			}
		}
		
		var r = container.getBoundingClientRect();
		
		if (r != null)
		{
			offsetLeft += r.left;
			offsetTop += r.top;
		}
		
		return new mxPoint(offsetLeft, offsetTop);
	},

	/**
	 * Function: getDocumentScrollOrigin
	 * 
	 * Returns the scroll origin of the given document or the current document
	 * if no document is given.
	 */
	getDocumentScrollOrigin: function(doc)
	{
		var wnd = doc.defaultView || doc.parentWindow;
			
		var x = (wnd != null && window.pageXOffset !== undefined) ? window.pageXOffset : (document.documentElement || document.body.parentNode || document.body).scrollLeft;
		var y = (wnd != null && window.pageYOffset !== undefined) ? window.pageYOffset : (document.documentElement || document.body.parentNode || document.body).scrollTop;
		
		return new mxPoint(x, y);
	},
	
	/**
	 * Function: getScrollOrigin
	 * 
	 * Returns the top, left corner of the viewrect as an <mxPoint>.
	 * 
	 * Parameters:
	 * 
	 * node - DOM node whose scroll origin should be returned.
	 * includeAncestors - Whether the scroll origin of the ancestors should be
	 * included. Default is false.
	 * includeDocument - Whether the scroll origin of the document should be
	 * included. Default is true.
	 */
	getScrollOrigin: function(node, includeAncestors, includeDocument)
	{
		includeAncestors = (includeAncestors != null) ? includeAncestors : false;
		includeDocument = (includeDocument != null) ? includeDocument : true;
		
		var doc = (node != null) ? node.ownerDocument : document;
		var b = doc.body;
		var d = doc.documentElement;
		var result = new mxPoint();
		var origin = (includeDocument) ? mxUtils.getDocumentScrollOrigin(doc) : null;

		// The styles are only needed to ignore the scroll origin of the
		// document for fixed nodes, so they are only computed if it is added
		var scrolled = origin != null && (origin.x != 0 || origin.y != 0);
		var fixed = false;

		while (node != null && node != b && node != d)
		{
			if (!isNaN(node.scrollLeft) && !isNaN(node.scrollTop))
			{
				result.x += node.scrollLeft;
				result.y += node.scrollTop;
			}

			if (scrolled && !fixed)
			{
				var style = mxUtils.getCurrentStyle(node);
				fixed = style != null && style.position == 'fixed';
			}

			node = (includeAncestors) ? node.parentNode : null;
		}

		if (scrolled && !fixed)
		{
			result.x += origin.x;
			result.y += origin.y;
		}

		return result;
	},

	/**
	 * Function: convertPoint
	 * 
	 * Converts the specified point (x, y) using the offset of the specified
	 * container and returns a new <mxPoint> with the result.
	 * 
	 * (code)
	 * var pt = mxUtils.convertPoint(graph.container,
	 *   mxEvent.getClientX(evt), mxEvent.getClientY(evt));
	 * (end)
	 * 
	 * Parameters:
	 * 
	 * container - DOM node to use for the offset.
	 * x - X-coordinate of the point to be converted.
	 * y - Y-coordinate of the point to be converted.
	 */
	convertPoint: function(container, x, y)
	{
		// The point and the bounding client rectangle are both relative to
		// the viewport, so the scroll origin of the document and fixed
		// ancestors do not matter and no styles are computed (this runs for
		// every mouse event). Adding the scroll origin of the document for
		// the container only if no ancestor was fixed moved the point by the
		// scroll origin of the document if an ancestor was fixed.
		var r = container.getBoundingClientRect();

		return new mxPoint(x - r.left + container.scrollLeft,
			y - r.top + container.scrollTop);
	},
	
	/**
	 * Function: removeJavascriptProtocol
	 * 
	 * Removes leading javascript: protocol from the given link. TAB, LF and CR
	 * are removed from the whole link before the check as the URL parser drops
	 * them before parsing, so java<TAB>script: is read as javascript: by the
	 * browser but is not matched by the check. They are kept by zapGremlins as
	 * that is used for general text where they are legitimate content, and no
	 * real URL can carry them through a parser that removes them.
	 * 
	 * Parameters:
	 * 
	 * link - String that represents the link.
	 */
	removeJavascriptProtocol: function(link)
	{
		link = (link != null) ? mxUtils.zapGremlins(link).replace(/[\t\n\r]/g, '') : null;

		while (link != null && mxUtils.ltrim(link.toLowerCase()).substring(0, 11) === 'javascript:')
		{
			link = link.substring(link.toLowerCase().indexOf(':') + 1);
		}

		return link;
	},
	
	/**
	 * Function: zapGremlins
	 *
	 * Removes all illegal control characters with ASCII code <32 except TAB, LF
	 * and CR, and all unpaired surrogates.
	 *
	 * Parameters:
	 *
	 * text - String that represents the text.
	 */
	zapGremlins: function(text)
	{
		var lastIndex = 0;
		var checked = [];

		for (var i = 0; i < text.length; i++)
		{
			var code = text.charCodeAt(i);
			var valid = (code >= 32 || code == 9 || code == 10 || code == 13) &&
				code != 0xFFFF && code != 0xFFFE;

			// Removes unpaired surrogates
			if (valid && code >= 0xD800 && code <= 0xDFFF)
			{
				if (code <= 0xDBFF)
				{
					var next = (i + 1 < text.length) ? text.charCodeAt(i + 1) : 0;
					valid = next >= 0xDC00 && next <= 0xDFFF;
				}
				else
				{
					var prev = (i > 0) ? text.charCodeAt(i - 1) : 0;
					valid = prev >= 0xD800 && prev <= 0xDBFF;
				}
			}

			if (!valid)
			{
				checked.push(text.substring(lastIndex, i));
				lastIndex = i + 1;
			}
		}

		if (lastIndex > 0 && lastIndex < text.length)
		{
			checked.push(text.substring(lastIndex));
		}

		return (checked.length == 0) ? text : checked.join('');
	},

	/**
	 * Function: ltrim
	 * 
	 * Strips all whitespaces from the beginning of the string. Without the
	 * second parameter, this will trim these characters:
	 * 
	 * - " " (ASCII 32 (0x20)), an ordinary space
	 * - "\t" (ASCII 9 (0x09)), a tab
	 * - "\n" (ASCII 10 (0x0A)), a new line (line feed)
	 * - "\r" (ASCII 13 (0x0D)), a carriage return
	 * - "\0" (ASCII 0 (0x00)), the NUL-byte
	 * - "\x0B" (ASCII 11 (0x0B)), a vertical tab
	 */
	ltrim: function(str, chars)
	{
		// Precompiled expression for the default characters
		var exp = (!chars) ? mxUtils.ltrimExpression :
			new RegExp("^[" + chars + "]+", "g");

		return (str != null) ? str.replace(exp, "") : null;
	},

	/**
	 * Variable: ltrimExpression
	 *
	 * Expression for <ltrim> with the default characters.
	 */
	ltrimExpression: new RegExp("^[\\s|\\0]+", "g"),

	/**
	 * Variable: rtrimExpression
	 *
	 * Expression for <rtrim> with the default characters.
	 */
	rtrimExpression: new RegExp("[\\s|\\0]"),
	
	/**
	 * Function: rtrim
	 * 
	 * Strips all whitespaces from the end of the string. Without the second
	 * parameter, this will trim these characters:
	 * 
	 * - " " (ASCII 32 (0x20)), an ordinary space
	 * - "\t" (ASCII 9 (0x09)), a tab
	 * - "\n" (ASCII 10 (0x0A)), a new line (line feed)
	 * - "\r" (ASCII 13 (0x0D)), a carriage return
	 * - "\0" (ASCII 0 (0x00)), the NUL-byte
	 * - "\x0B" (ASCII 11 (0x0B)), a vertical tab
	 */
	rtrim: function(str, chars)
	{
		if (str != null)
		{
			// Scans backwards as [chars]+$ takes quadratic time on a long run
			// of these characters that is not at the end of the string
			var exp = (!chars) ? mxUtils.rtrimExpression :
				new RegExp("[" + chars + "]");
			var end = str.length;

			while (end > 0 && exp.test(str.charAt(end - 1)))
			{
				end--;
			}

			return str.substring(0, end);
		}
		else
		{
			return null;
		}
	},
	
	/**
	 * Function: trim
	 * 
	 * Strips all whitespaces from both end of the string.
	 * Without the second parameter, Javascript function will trim these
	 * characters:
	 * 
	 * - " " (ASCII 32 (0x20)), an ordinary space
	 * - "\t" (ASCII 9 (0x09)), a tab
	 * - "\n" (ASCII 10 (0x0A)), a new line (line feed)
	 * - "\r" (ASCII 13 (0x0D)), a carriage return
	 * - "\0" (ASCII 0 (0x00)), the NUL-byte
	 * - "\x0B" (ASCII 11 (0x0B)), a vertical tab
	 */
	trim: function(str, chars)
	{
		return mxUtils.ltrim(mxUtils.rtrim(str, chars), chars);
	},

	/**
	 * Function: hashCode
	 *
	 * Returns a 32-bit hash of the given string as an unsigned
	 * base36 string.
	 *
	 * Parameters:
	 *
	 * str - String to be hashed.
	 */
	hashCode: function(str)
	{
		var h = 5381;

		for (var i = 0; i < str.length; i++)
		{
			h = ((h << 5) + h + str.charCodeAt(i)) | 0;
		}

		return (h >>> 0).toString(36);
	},
	
	/**
	 * Function: isNumeric
	 * 
	 * Returns true if the specified value is numeric, that is, if it is not
	 * null, not an empty string, not a HEX number and isNaN returns false.
	 * 
	 * Parameters:
	 * 
	 * n - String representing the possibly numeric value.
	 */
	isNumeric: function(n)
	{
		return !isNaN(parseFloat(n)) && isFinite(n) && (typeof(n) != 'string' || n.toLowerCase().indexOf('0x') < 0);
	},

	/**
	 * Function: isInteger
	 * 
	 * Returns true if the given value is an valid integer number.
	 * 
	 * Parameters:
	 * 
	 * n - String representing the possibly numeric value.
	 */
	isInteger: function(n)
	{
		return String(parseInt(n)) === String(n);
	},

	/**
	 * Function: mod
	 * 
	 * Returns the remainder of division of n by m. You should use this instead
	 * of the built-in operation as the built-in operation does not properly
	 * handle negative numbers.
	 */
	mod: function(n, m)
	{
		return ((n % m) + m) % m;
	},

	/**
	 * Function: unscale
	 *
	 * Returns the given scaled coordinate in model units, that is, divided by
	 * scale minus the optional translate, without the floating point noise of
	 * the conversion so that rounding the result does not depend on the scale
	 * or translate of the view.
	 *
	 * Parameters:
	 *
	 * value - Scaled coordinate to be converted.
	 * scale - Scale of the view.
	 * translate - Optional translate along the axis of the coordinate. Default
	 * is 0.
	 */
	unscale: function(value, scale, translate)
	{
		translate = (translate != null) ? translate : 0;

		return Math.round((value / scale - translate) * 1e6) / 1e6;
	},

	/**
	 * Function: intersection
	 * 
	 * Returns the intersection of two lines as an <mxPoint>.
	 * 
	 * Parameters:
	 * 
	 * x0 - X-coordinate of the first line's startpoint.
	 * y0 - X-coordinate of the first line's startpoint.
	 * x1 - X-coordinate of the first line's endpoint.
	 * y1 - Y-coordinate of the first line's endpoint.
	 * x2 - X-coordinate of the second line's startpoint.
	 * y2 - Y-coordinate of the second line's startpoint.
	 * x3 - X-coordinate of the second line's endpoint.
	 * y3 - Y-coordinate of the second line's endpoint.
	 */
	intersection: function (x0, y0, x1, y1, x2, y2, x3, y3)
	{
		var denom = ((y3 - y2) * (x1 - x0)) - ((x3 - x2) * (y1 - y0));
		var nume_a = ((x3 - x2) * (y0 - y2)) - ((y3 - y2) * (x0 - x2));
		var nume_b = ((x1 - x0) * (y0 - y2)) - ((y1 - y0) * (x0 - x2));

		var ua = nume_a / denom;
		var ub = nume_b / denom;

		// Makes more robust against rounding errors
		var eps = 0.000001;

		if (ua >= -eps && ua <= 1.0 + eps && ub >= -eps && ub <= 1.0 + eps)
		{
			// Get the intersection point
			var x = x0 + ua * (x1 - x0);
			var y = y0 + ua * (y1 - y0);
			
			return new mxPoint(x, y);
		}
		
		// No intersection
		return null;
	},
	
	/**
	 * Function: ptSegDistSq
	 * 
	 * Returns the square distance between a segment and a point. To get the
	 * distance between a point and a line (with infinite length) use
	 * <mxUtils.ptLineDist>.
	 * 
	 * Parameters:
	 * 
	 * x1 - X-coordinate of the startpoint of the segment.
	 * y1 - Y-coordinate of the startpoint of the segment.
	 * x2 - X-coordinate of the endpoint of the segment.
	 * y2 - Y-coordinate of the endpoint of the segment.
	 * px - X-coordinate of the point.
	 * py - Y-coordinate of the point.
	 */
	ptSegDistSq: function(x1, y1, x2, y2, px, py)
    {
		x2 -= x1;
		y2 -= y1;

		px -= x1;
		py -= y1;

		var dotprod = px * x2 + py * y2;
		var projlenSq;

		if (dotprod <= 0.0)
		{
		    projlenSq = 0.0;
		}
		else
		{
		    px = x2 - px;
		    py = y2 - py;
		    dotprod = px * x2 + py * y2;

		    if (dotprod <= 0.0)
		    {
				projlenSq = 0.0;
		    }
		    else
		    {
				projlenSq = dotprod * dotprod / (x2 * x2 + y2 * y2);
		    }
		}

		var lenSq = px * px + py * py - projlenSq;
		
		if (lenSq < 0)
		{
		    lenSq = 0;
		}
		
		return lenSq;
    },
	
	/**
	 * Function: ptLineDist
	 * 
	 * Returns the distance between a line defined by two points and a point.
	 * To get the distance between a point and a segment (with a specific
	 * length) use <mxUtils.ptSegDistSq>.
	 * 
	 * Parameters:
	 * 
	 * x1 - X-coordinate of point 1 of the line.
	 * y1 - Y-coordinate of point 1 of the line.
	 * x2 - X-coordinate of point 1 of the line.
	 * y2 - Y-coordinate of point 1 of the line.
	 * px - X-coordinate of the point.
	 * py - Y-coordinate of the point.
	 */
    ptLineDist: function(x1, y1, x2, y2, px, py)
    {
		return Math.abs((y2 - y1) * px - (x2 - x1) * py + x2 * y1 - y2 * x1) /
			Math.sqrt((y2 - y1) * (y2 - y1) + (x2 - x1) * (x2 - x1));
    },
    	
	/**
	 * Function: relativeCcw
	 * 
	 * Returns 1 if the given point on the right side of the segment, 0 if its
	 * on the segment, and -1 if the point is on the left side of the segment.
	 * 
	 * Parameters:
	 * 
	 * x1 - X-coordinate of the startpoint of the segment.
	 * y1 - Y-coordinate of the startpoint of the segment.
	 * x2 - X-coordinate of the endpoint of the segment.
	 * y2 - Y-coordinate of the endpoint of the segment.
	 * px - X-coordinate of the point.
	 * py - Y-coordinate of the point.
	 */
	relativeCcw: function(x1, y1, x2, y2, px, py)
    {
		x2 -= x1;
		y2 -= y1;
		px -= x1;
		py -= y1;
		var ccw = px * y2 - py * x2;
		
		if (ccw == 0.0)
		{
		    ccw = px * x2 + py * y2;
		    
		    if (ccw > 0.0)
		    {
				px -= x2;
				py -= y2;
				ccw = px * x2 + py * y2;
				
				if (ccw < 0.0)
				{
				    ccw = 0.0;
				}
		    }
		}
		
		return (ccw < 0.0) ? -1 : ((ccw > 0.0) ? 1 : 0);
    },
    
	/**
	 * Function: animateChanges
	 * 
	 * See <mxEffects.animateChanges>. This is for backwards compatibility and
	 * will be removed later.
	 */
	animateChanges: function(graph, changes)
	{
		// LATER: Deprecated, remove this function
    	mxEffects.animateChanges.apply(this, arguments);
	},
    
	/**
	 * Function: cascadeOpacity
	 * 
	 * See <mxEffects.cascadeOpacity>. This is for backwards compatibility and
	 * will be removed later.
	 */
    cascadeOpacity: function(graph, cell, opacity)
	{
		mxEffects.cascadeOpacity.apply(this, arguments);
	},

	/**
	 * Function: fadeOut
	 * 
	 * See <mxEffects.fadeOut>. This is for backwards compatibility and
	 * will be removed later.
	 */
	fadeOut: function(node, from, remove, step, delay, isEnabled)
	{
		mxEffects.fadeOut.apply(this, arguments);
	},
	
	/**
	 * Function: setOpacity
	 * 
	 * Sets the opacity of the specified DOM node to the given value in %.
	 * 
	 * Parameters:
	 * 
	 * node - DOM node to set the opacity for.
	 * value - Opacity in %. Possible values are between 0 and 100.
	 */
	setOpacity: function(node, value)
	{
		node.style.opacity = (value / 100);
	},

	/**
	 * Function: createElementNs
	 * 
	 * Helper function for creating an element in a namespace.
	 * 
	 * Parameters:
	 * 
	 * doc - Owner document of the new element.
	 * ns - Namespace for the element.
	 * tagName - Qualified name of the element.
	 */
	createElementNs: function(doc, ns, tagName)
	{
		if (doc.createElementNS != null)
		{
			return doc.createElementNS(ns, tagName);
		}
		else
		{
			var elt = doc.createElement(tagName);
			
			if (namespace != null)
			{
				elt.setAttribute('xmlns', ns);
			}
			
			return elt;
		}
	},
	
	/**
	 * Function: createImage
	 * 
	 * Creates and returns an image (IMG node).
	 * 
	 * Parameters:
	 * 
	 * src - URL that points to the image to be displayed.
	 */
	createImage: function(src)
	{
        var imageNode = null;
		imageNode = document.createElement('img');
		imageNode.setAttribute('src', src);
		imageNode.setAttribute('border', '0');
		
		return imageNode;
	},

	/**
	 * Function: sortCells
	 * 
	 * Sorts the given cells according to the order in the cell hierarchy.
	 * Ascending is optional and defaults to true.
	 */
	sortCells: function(cells, ascending)
	{
		ascending = (ascending != null) ? ascending : true;

		if (cells.length > 1)
		{
			// Ranks the cells in the order of their paths (see mxCellPath.compare)
			// in a tree of the paths, where the paths of the ancestors are created
			// once. Creating and comparing the path of each cell is quadratic in
			// the depth of the hierarchy. As in mxCellPath, cells without a parent
			// have the empty path and the paths of cells in different trees are
			// compared as if they were in the same tree.
			var root = {children: null};
			var nodes = new mxDictionary();
			var indices = new mxDictionary();

			// Returns the index of the child in the parent. Creates a lookup for
			// the children of a parent that is used often as mxCell.getIndex is
			// linear in the number of children.
			var getIndex = function(parent, child)
			{
				var entry = indices.get(parent);

				if (entry == null)
				{
					entry = {count: 0, lookup: null};
					indices.put(parent, entry);
				}

				if (entry.lookup == null && ++entry.count > 8)
				{
					entry.lookup = new mxDictionary();

					for (var i = parent.getChildCount() - 1; i >= 0; i--)
					{
						entry.lookup.put(parent.getChildAt(i), i);
					}
				}

				var index = (entry.lookup != null) ? entry.lookup.get(child) :
					parent.getIndex(child);

				return (index != null) ? index : -1;
			};

			var getNode = function(cell)
			{
				var node = (cell != null) ? nodes.get(cell) : root;
				var path = [];

				while (node == null)
				{
					var parent = cell.getParent();

					if (parent == null)
					{
						node = root;
					}
					else
					{
						path.push(cell);
						cell = parent;
						node = nodes.get(cell);
					}
				}

				if (cell != null)
				{
					nodes.put(cell, node);
				}

				for (var i = path.length - 1; i >= 0; i--)
				{
					var index = getIndex(path[i].getParent(), path[i]);

					if (node.children == null)
					{
						node.children = {};
					}

					var child = node.children[index];

					if (child == null)
					{
						child = {index: index, children: null};
						node.children[index] = child;
					}

					node = child;
					nodes.put(path[i], node);
				}

				return node;
			};

			for (var i = 0; i < cells.length; i++)
			{
				getNode(cells[i]);
			}

			// Ranks the paths in preorder with the children ordered by index
			var stack = [root];
			var rank = 0;

			while (stack.length > 0)
			{
				var node = stack.pop();
				node.rank = rank++;

				if (node.children != null)
				{
					var children = [];

					for (var key in node.children)
					{
						children.push(node.children[key]);
					}

					// Pushes the first child last so that it is visited first
					children.sort(function(c1, c2)
					{
						return c2.index - c1.index;
					});

					for (var i = 0; i < children.length; i++)
					{
						stack.push(children[i]);
					}
				}
			}

			cells.sort(function(o1, o2)
			{
				var comp = getNode(o1).rank - getNode(o2).rank;

				return (comp == 0) ? 0 : (((comp > 0) == ascending) ? 1 : -1);
			});
		}

		return cells;
	},

	/**
	 * Function: getStylename
	 * 
	 * Returns the stylename in a style of the form [(stylename|key=value);] or
	 * an empty string if the given style does not contain a stylename.
	 * 
	 * Parameters:
	 * 
	 * style - String of the form [(stylename|key=value);].
	 */
	getStylename: function(style)
	{
		if (style != null)
		{
			var pairs = style.split(';');
			var stylename = pairs[0];
			
			if (stylename.indexOf('=') < 0)
			{
				return stylename;
			}
		}
				
		return '';
	},

	/**
	 * Function: getStylenames
	 * 
	 * Returns the stylenames in a style of the form [(stylename|key=value);]
	 * or an empty array if the given style does not contain any stylenames.
	 * 
	 * Parameters:
	 * 
	 * style - String of the form [(stylename|key=value);].
	 */
	getStylenames: function(style)
	{
		var result = [];
		
		if (style != null)
		{
			var pairs = style.split(';');
			
			for (var i = 0; i < pairs.length; i++)
			{
				if (pairs[i].indexOf('=') < 0)
				{
					result.push(pairs[i]);
				}
			}
		}
				
		return result;
	},

	/**
	 * Function: indexOfStylename
	 * 
	 * Returns the index of the given stylename in the given style. This
	 * returns -1 if the given stylename does not occur (as a stylename) in the
	 * given style, otherwise it returns the index of the first character.
	 */
	indexOfStylename: function(style, stylename)
	{
		if (style != null && stylename != null)
		{
			var tokens = style.split(';');
			var pos = 0;
			
			for (var i = 0; i < tokens.length; i++)
			{
				if (tokens[i] == stylename)
				{
					return pos;
				}
				
				pos += tokens[i].length + 1;
			}
		}

		return -1;
	},
	
	/**
	 * Function: addStylename
	 * 
	 * Adds the specified stylename to the given style if it does not already
	 * contain the stylename.
	 */
	addStylename: function(style, stylename)
	{
		if (mxUtils.indexOfStylename(style, stylename) < 0)
		{
			if (style == null)
			{
				style = '';
			}
			else if (style.length > 0 && style.charAt(style.length - 1) != ';')
			{
				style += ';';
			}
			
			style += stylename;
		}
		
		return style;
	},
	
	/**
	 * Function: removeStylename
	 * 
	 * Removes all occurrences of the specified stylename in the given style
	 * and returns the updated style. Trailing semicolons are not preserved.
	 */
	removeStylename: function(style, stylename)
	{
		var result = [];
		
		if (style != null)
		{
			var tokens = style.split(';');
			
			for (var i = 0; i < tokens.length; i++)
			{
				if (tokens[i] != stylename)
				{
					result.push(tokens[i]);
				}
			}
		}
		
		return result.join(';');
	},
	
	/**
	 * Function: removeAllStylenames
	 * 
	 * Removes all stylenames from the given style and returns the updated
	 * style.
	 */
	removeAllStylenames: function(style)
	{
		var result = [];
		
		if (style != null)
		{
			var tokens = style.split(';');
			
			for (var i = 0; i < tokens.length; i++)
			{
				// Keeps the key, value assignments
				if (tokens[i].indexOf('=') >= 0)
				{
					result.push(tokens[i]);
				}
			}
		}
		
		return result.join(';');
	},

	/**
	 * Function: setCellStyles
	 * 
	 * Assigns the value for the given key in the styles of the given cells, or
	 * removes the key from the styles if the value is null.
	 * 
	 * Parameters:
	 * 
	 * model - <mxGraphModel> to execute the transaction in.
	 * cells - Array of <mxCells> to be updated.
	 * key - Key of the style to be changed.
	 * value - New value for the given key.
	 */
	setCellStyles: function(model, cells, key, value)
	{
		if (cells != null && cells.length > 0)
		{
			model.beginUpdate();
			try
			{
				for (var i = 0; i < cells.length; i++)
				{
					if (cells[i] != null)
					{
						var style = mxUtils.setStyle(model.getStyle(cells[i]), key, value);
						model.setStyle(cells[i], style);
					}
				}
			}
			finally
			{
				model.endUpdate();
			}
		}
	},

	/**
	 * Parses a comma-separated list of CSS color values, including hex, named colors,
	 * rgb(a), var() with fallbacks, and light-dark() functions.
	 */
	parseColorList: function(colorString)
	{
		var colors = [];

		// Tokenize the string to handle nested functions correctly.
		var tokenizer = /var\([^)]+\)|light-dark\([^)]+\)|(?:rgba?|hsla?|hwb|lab|lch|color)\([^)]+\)|#[0-9a-f]{3,8}|[a-z-]+/gi;
		var matches = colorString.match(tokenizer);

		if (!matches)
		{
			// Handle cases where the string might not contain any recognized color formats.
			if (colorString.trim() !== '')
			{
				colors.push(colorString.trim());
			}

			return colors;
		}
		else
		{
			return matches;
		}
	},

	/**
	 * Function: parseColor
	 * 
	 * Returns an object with r, g, b and a properties in the range 0-255, or
	 * 0-1 for a with 1 being the default if alpha was not specified.
	 */
	parseColor: function(color, alpha)
	{
		var a = (alpha != null) ? alpha : 1;
		var result = null;

		if (color != null && color != mxConstants.NONE)
		{
			if (mxUtils.isRgbColor(color))
			{
				var rgb = color.replace(/[^\d,.]/g, '').split(',');
				var r = parseInt(rgb[0]);
				var g = parseInt(rgb[1]);
				var b = parseInt(rgb[2]);

				if (rgb.length == 4)
				{
					a = parseFloat(rgb[3]);
				}

				result = {r: r, g: g, b: b, a: a};
			}
			else
			{
				// Converts HTML color names to hex codes
				if (!mxUtils.isHexColor(color))
				{
					color = mxUtils.color2hex(color);
				}

				color = color.substring(1);
				var r = parseInt(color.substr(0, 2), 16);
				var g = parseInt(color.substr(2, 2), 16);
				var b = parseInt(color.substr(4, 2), 16);

				if (color.length > 6)
				{
					a = (parseInt(color.substr(6, 2), 16) / 255).toFixed(3);
				}

				result = {r: r, g: g, b: b, a: a};
			}
		}

		return result;
	},
	
	/**
	 * Function: hex2rgb
	 * 
	 * Converts the given hexadecimal color value to an RGB string.
	 */
	hex2rgb: function(value)
	{
		var rgb = mxUtils.parseColor(value);

		if (rgb != null)
		{
			value = 'rgb(' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ')';
		}

		return value;
	},
	
	/**
	 * Function: hex2rgba
	 * 
	 * Converts the given hexadecimal color value to an RGBA string.
	 */
	hex2rgba: function(value, alpha)
	{
		var rgba = mxUtils.parseColor(value, alpha);

		if (rgba != null)
		{
			value = 'rgba(' + rgba.r + ', ' + rgba.g + ', ' +
				rgba.b + ', ' + rgba.a + ')';
		}
		
		return value;
	},
	
	/**
	 * 	Function: rgba2hex
	 * 
	 *  Converts the given RGBA color value to a hexadecimal string (or return the original input if it's not rgb).
	 */
	rgba2hex: function (color)
	{
		var rgb = mxUtils.parseColor(color);
		
		return (rgb != null) ? '#' +
			('0' + rgb.r.toString(16)).slice(-2) +
			('0' + rgb.g.toString(16)).slice(-2) +
			('0' + rgb.b.toString(16)).slice(-2) +
			(rgb.a < 1 ?
				('0' + Math.round(rgb.a * 255).toString(16)).slice(-2) : '') :
				color;
	},
	
	/**
	 * 	Function: color2hex
	 * 
	 * Converts any given rgb, hex or named color to a hexadecimal string or returns
	 * the defaultColor if the given color is not valid. If the defaultColor is not
	 * specified then it returns #000000. This returns the defaultColor for
	 * rgba(0,0,0,0).
	 */
	color2hex: function (color, defaultColor)
	{
		var result = (defaultColor != null) ? defaultColor : '#000000';

		try
		{
			if (color != null)
			{
				color = String(color).replace(/\s/g, '');
	
				if (color.toLowerCase() == mxUtils.normalizedValidInvalidColor)
				{
					result = '#000000';
				}
				else
				{
					mxUtils.canvasContext.fillStyle = mxUtils.validInvalidColor;
					mxUtils.canvasContext.fillStyle = color;
					
					if (mxUtils.canvasContext.fillStyle != mxUtils.validInvalidColor)
					{
						result = mxUtils.canvasContext.fillStyle;

						if (mxUtils.isRgbColor(result))
						{
							result = mxUtils.rgba2hex(result);
						}
					}
					else if (color.length > 1 && color.charAt(0) == '#')
					{
						// Tries resolving as named color
						mxUtils.canvasContext.fillStyle = color.substring(1);

						if (mxUtils.canvasContext.fillStyle != mxUtils.validInvalidColor)
						{
							result = mxUtils.canvasContext.fillStyle;
						}
					}
				}
			}
		}
		catch (e)
		{
			// ignore
		}

		return result;
	},
	
	/**
	 * Function: setStyle
	 * 
	 * Adds or removes the given key, value pair to the style and returns the
	 * new style. If value is null or zero length then the key is removed from
	 * the style. This is for cell styles, not for CSS styles.
	 * 
	 * Parameters:
	 * 
	 * style - String of the form [(stylename|key=value);].
	 * key - Key of the style to be changed.
	 * value - New value for the given key.
	 */
	setStyle: function(style, key, value)
	{
		var isValue = value != null && (typeof(value.length) == 'undefined' || value.length > 0);

		if (style != null && typeof style !== 'string')
		{
			style = '' + style;
		}

		if (style == null || style.length == 0)
		{
			if (isValue)
			{
				style = key + '=' + value + ';';
			}
		}
		else
		{
			if (style.substring(0, key.length + 1) == key + '=')
			{
				var next = style.indexOf(';');
				
				if (isValue)
				{
					style = key + '=' + value + ((next < 0) ? ';' : style.substring(next));
				}
				else
				{
					// Skips empty entries after the removed key so that the
					// remaining style does not start with a semicolon, which
					// would ignore the default style of the cell
					while (next >= 0 && style.charAt(next + 1) == ';')
					{
						next++;
					}

					style = (next < 0 || next == style.length - 1) ? '' : style.substring(next + 1);
				}
			}
			else
			{
				var index = style.indexOf(';' + key + '=');
				
				if (index < 0)
				{
					if (isValue)
					{
						var sep = (style.charAt(style.length - 1) == ';') ? '' : ';';
						style = style + sep + key + '=' + value + ';';
					}
				}
				else
				{
					var next = style.indexOf(';', index + 1);
					
					if (isValue)
					{
						style = style.substring(0, index + 1) + key + '=' + value + ((next < 0) ? ';' : style.substring(next));
					}
					else
					{
						style = style.substring(0, index) + ((next < 0) ? ';' : style.substring(next));
					}
				}
			}
		}
		
		return style;
	},

	/**
	 * Function: setCellStyleFlags
	 * 
	 * Sets or toggles the flag bit for the given key in the cell's styles.
	 * If value is null then the flag is toggled.
	 * 
	 * Example:
	 * 
	 * (code)
	 * var cells = graph.getSelectionCells();
	 * mxUtils.setCellStyleFlags(graph.model,
	 * 			cells,
	 * 			mxConstants.STYLE_FONTSTYLE,
	 * 			mxConstants.FONT_BOLD);
	 * (end)
	 * 
	 * Toggles the bold font style.
	 * 
	 * Parameters:
	 * 
	 * model - <mxGraphModel> that contains the cells.
	 * cells - Array of <mxCells> to change the style for.
	 * key - Key of the style to be changed.
	 * flag - Integer for the bit to be changed.
	 * value - Optional boolean value for the flag.
	 */
	setCellStyleFlags: function(model, cells, key, flag, value)
	{
		if (cells != null && cells.length > 0)
		{
			model.beginUpdate();
			try
			{
				for (var i = 0; i < cells.length; i++)
				{
					if (cells[i] != null)
					{
						var style = mxUtils.setStyleFlag(
							model.getStyle(cells[i]),
							key, flag, value);
						model.setStyle(cells[i], style);
					}
				}
			}
			finally
			{
				model.endUpdate();
			}
		}
	},
	
	/**
	 * Function: setStyleFlag
	 * 
	 * Sets or removes the given key from the specified style and returns the
	 * new style. If value is null then the flag is toggled.
	 * 
	 * Parameters:
	 * 
	 * style - String of the form [(stylename|key=value);].
	 * key - Key of the style to be changed.
	 * flag - Integer for the bit to be changed.
	 * value - Optional boolean value for the given flag.
	 */
	setStyleFlag: function(style, key, flag, value)
	{
		if (style == null || typeof style !== 'string' || style.length == 0)
		{
			if (value || value == null)
			{
				style = key+'='+flag;
			}
			else
			{
				style = key+'=0';
			}
		}
		else
		{
			var index = style.indexOf(key+'=');
			
			if (index < 0)
			{
				var sep = (style.charAt(style.length-1) == ';') ? '' : ';';

				if (value || value == null)
				{
					style = style + sep + key + '=' + flag;
				}
				else
				{
					style = style + sep + key + '=0';
				}
			}
			else
			{
				var cont = style.indexOf(';', index);
				var tmp = '';
				
				if (cont < 0)
				{
					tmp  = style.substring(index+key.length+1);
				}
				else
				{
					tmp = style.substring(index+key.length+1, cont);
				}
				
				if (value == null)
				{
					tmp = parseInt(tmp) ^ flag;
				}
				else if (value)
				{
					tmp = parseInt(tmp) | flag;
				}
				else
				{
					tmp = parseInt(tmp) & ~flag;
				}
				
				style = style.substring(0, index) + key + '=' + tmp +
					((cont >= 0) ? style.substring(cont) : '');
			}
		}
		
		return style;
	},
	
	/**
	 * Function: getAlignmentAsPoint
	 * 
	 * Returns an <mxPoint> that represents the horizontal and vertical alignment
	 * for numeric computations. X is -0.5 for center, -1 for right and 0 for
	 * left alignment. Y is -0.5 for middle, -1 for bottom and 0 for top
	 * alignment. Default values for missing arguments is top, left.
	 */
	getAlignmentAsPoint: function(align, valign)
	{
		var dx = -0.5;
		var dy = -0.5;
		
		// Horizontal alignment
		if (align == mxConstants.ALIGN_LEFT)
		{
			dx = 0;
		}
		else if (align == mxConstants.ALIGN_RIGHT)
		{
			dx = -1;
		}

		// Vertical alignment
		if (valign == mxConstants.ALIGN_TOP)
		{
			dy = 0;
		}
		else if (valign == mxConstants.ALIGN_BOTTOM)
		{
			dy = -1;
		}
		
		return new mxPoint(dx, dy);
	},
	
	/**
	 * Function: getSizeForString
	 * 
	 * Returns an <mxRectangle> with the size (width and height in pixels) of
	 * the given string. The string may contain HTML markup. Newlines should be
	 * converted to <br> before calling this method. The caller is responsible
	 * for sanitizing the HTML markup.
	 * 
	 * Example:
	 * 
	 * (code)
	 * var label = graph.getLabel(cell).replace(/\n/g, "<br>");
	 * var size = graph.getSizeForString(label);
	 * (end)
	 * 
	 * Parameters:
	 * 
	 * text - String whose size should be returned.
	 * fontSize - Integer that specifies the font size in pixels. Default is
	 * <mxConstants.DEFAULT_FONTSIZE>.
	 * fontFamily - String that specifies the name of the font family. Default
	 * is <mxConstants.DEFAULT_FONTFAMILY>.
	 * textWidth - Optional width for text wrapping.
	 * fontStyle - Optional font style.
	 */
	/**
	 * Persistent div and state for getSizeForString. Lazy-initialized
	 * on first call. Property values are tracked to skip DOM mutations
	 * when inputs haven't changed, avoiding unnecessary reflows.
	 */
	_measureDiv: null,
	_measureCache: null,

	getSizeForString: function(text, fontSize, fontFamily, textWidth, fontStyle)
	{
		fontSize = (fontSize != null) ? fontSize : mxConstants.DEFAULT_FONTSIZE;
		fontFamily = (fontFamily != null) ? fontFamily : mxConstants.DEFAULT_FONTFAMILY;
		fontStyle = (fontStyle != null) ? fontStyle : 0;

		// Lazy-initialize persistent measurement div
		if (mxUtils._measureDiv == null)
		{
			var div = document.createElement('div');
			div.style.position = 'absolute';
			div.style.visibility = 'hidden';
			div.style.display = 'inline-block';
			div.style.zoom = '1';
			document.body.appendChild(div);
			mxUtils._measureDiv = div;
			mxUtils._measureCache = {};
		}

		var div = mxUtils._measureDiv;
		var cache = mxUtils._measureCache;

		// Compute derived values
		var fontSizePx = Math.round(fontSize) + 'px';
		var lineHeight = (mxConstants.ABSOLUTE_LINE_HEIGHT) ?
			(fontSize * mxConstants.LINE_HEIGHT) + 'px' :
			(mxConstants.LINE_HEIGHT * mxSvgCanvas2D.prototype.lineHeightCorrection);
		var fontWeight = ((fontStyle & mxConstants.FONT_BOLD) == mxConstants.FONT_BOLD) ? 'bold' : '';
		var fontStyleCss = ((fontStyle & mxConstants.FONT_ITALIC) == mxConstants.FONT_ITALIC) ? 'italic' : '';

		var txtDecor = '';

		if ((fontStyle & mxConstants.FONT_UNDERLINE) == mxConstants.FONT_UNDERLINE)
		{
			txtDecor = 'underline';
		}

		if ((fontStyle & mxConstants.FONT_STRIKETHROUGH) == mxConstants.FONT_STRIKETHROUGH)
		{
			txtDecor = (txtDecor.length > 0) ? txtDecor + ' line-through' : 'line-through';
		}

		var whiteSpace = (textWidth != null) ? 'normal' : 'nowrap';
		var widthPx = (textWidth != null) ? textWidth + 'px' : '';

		// Only mutate DOM properties that have changed
		if (cache.fontFamily !== fontFamily)
		{
			div.style.fontFamily = fontFamily;
			cache.fontFamily = fontFamily;
		}

		if (cache.fontSizePx !== fontSizePx)
		{
			div.style.fontSize = fontSizePx;
			cache.fontSizePx = fontSizePx;
		}

		if (cache.lineHeight !== lineHeight)
		{
			div.style.lineHeight = lineHeight;
			cache.lineHeight = lineHeight;
		}

		if (cache.fontWeight !== fontWeight)
		{
			div.style.fontWeight = fontWeight;
			cache.fontWeight = fontWeight;
		}

		if (cache.fontStyleCss !== fontStyleCss)
		{
			div.style.fontStyle = fontStyleCss;
			cache.fontStyleCss = fontStyleCss;
		}

		if (cache.txtDecor !== txtDecor)
		{
			div.style.textDecoration = txtDecor;
			cache.txtDecor = txtDecor;
		}

		if (cache.whiteSpace !== whiteSpace)
		{
			div.style.whiteSpace = whiteSpace;
			cache.whiteSpace = whiteSpace;
		}

		if (cache.widthPx !== widthPx)
		{
			div.style.width = widthPx;
			cache.widthPx = widthPx;
		}

		// innerHTML assignment always dirties the element, so compare first
		if (cache.text !== text)
		{
			div.innerHTML = text;
			cache.text = text;
		}

		var size = new mxRectangle(0, 0, div.offsetWidth, div.offsetHeight);

		// Removes markup after measuring, as the element stays in the page,
		// where a style element of the markup would apply and an element with
		// a fixed position and visibility:visible would cover the page
		if (typeof text === 'string' && text.indexOf('<') >= 0)
		{
			div.innerHTML = '';
			cache.text = null;
		}

		return size;
	},
	
	/**
	 * Function: deprecated
	 *
	 * Writes a warning to the console the first time the deprecated function
	 * with the given name is called. Deprecated functions are removed in a
	 * later release.
	 */
	deprecated: function(name)
	{
		if (mxUtils.deprecatedCalls == null)
		{
			mxUtils.deprecatedCalls = {};
		}

		if (!mxUtils.deprecatedCalls[name] && typeof console !== 'undefined')
		{
			mxUtils.deprecatedCalls[name] = true;
			console.warn(name + ' is deprecated and will be removed in a later release');
		}
	},

	/**
	 * Function: getViewXml
	 *
	 * Deprecated. Returns the XML of the view of the given graph (see
	 * <mxGraphViewCodec>).
	 */
	getViewXml: function(graph, scale, cells, x0, y0)
	{
		mxUtils.deprecated('mxUtils.getViewXml');
		x0 = (x0 != null) ? x0 : 0;
		y0 = (y0 != null) ? y0 : 0;
		scale = (scale != null) ? scale : 1;

		if (cells == null)
		{
			var model = graph.getModel();
			cells = [model.getRoot()];
		}
		
		var view = graph.getView();
		var result = null;

		// Disables events on the view
		var eventsEnabled = view.isEventsEnabled();
		view.setEventsEnabled(false);

		// Workaround for label bounds not taken into account for image export.
		// Creates a temporary draw pane which is used for rendering the text.
		// Text rendering is required for finding the bounds of the labels.
		var drawPane = view.drawPane;
		var overlayPane = view.overlayPane;

		if (graph.dialect == mxConstants.DIALECT_SVG)
		{
			view.drawPane = document.createElementNS(mxConstants.NS_SVG, 'g');
			view.canvas.appendChild(view.drawPane);

			// Redirects cell overlays into temporary container
			view.overlayPane = document.createElementNS(mxConstants.NS_SVG, 'g');
			view.canvas.appendChild(view.overlayPane);
		}
		else
		{
			view.drawPane = view.drawPane.cloneNode(false);
			view.canvas.appendChild(view.drawPane);
			
			// Redirects cell overlays into temporary container
			view.overlayPane = view.overlayPane.cloneNode(false);
			view.canvas.appendChild(view.overlayPane);
		}

		// Resets the translation
		var translate = view.getTranslate();
		view.translate = new mxPoint(x0, y0);

		// Creates the temporary cell states in the view
		var temp = new mxTemporaryCellStates(graph.getView(), scale, cells);

		try
		{
			var enc = new mxCodec();
			result = enc.encode(graph.getView());
		}
		finally
		{
			temp.destroy();
			view.translate = translate;
			view.canvas.removeChild(view.drawPane);
			view.canvas.removeChild(view.overlayPane);
			view.drawPane = drawPane;
			view.overlayPane = overlayPane;
			view.setEventsEnabled(eventsEnabled);
		}

		return result;
	},
	
	/**
	 * Function: getScaleForPageCount
	 * 
	 * Returns the scale to be used for printing the graph with the given
	 * bounds across the specifies number of pages with the given format. The
	 * scale is always computed such that it given the given amount or fewer
	 * pages in the print output. See <mxPrintPreview> for an example.
	 * 
	 * Parameters:
	 * 
	 * pageCount - Specifies the number of pages in the print output.
	 * graph - <mxGraph> that should be printed.
	 * pageFormat - Optional <mxRectangle> that specifies the page format.
	 * Default is <mxConstants.PAGE_FORMAT_A4_PORTRAIT>.
	 * border - The border along each side of every page.
	 */
	getScaleForPageCount: function(pageCount, graph, pageFormat, border)
	{
		if (pageCount < 1)
		{
			// We can't work with less than 1 page, return no scale
			// change
			return 1;
		}
		
		pageFormat = (pageFormat != null) ? pageFormat : mxConstants.PAGE_FORMAT_A4_PORTRAIT;
		border = (border != null) ? border : 0;
		
		var availablePageWidth = pageFormat.width - (border * 2);
		var availablePageHeight = pageFormat.height - (border * 2);

		// Work out the number of pages required if the
		// graph is not scaled.
		var graphBounds = mxRectangle.fromRectangle(graph.getGraphBounds());
		var sc = graph.getView().getScale();
		graphBounds.width /= sc;
		graphBounds.height /= sc;
		var graphWidth = graphBounds.width;
		var graphHeight = graphBounds.height;
		var scale = 1;
		
		// The ratio of the width/height for each printer page
		var pageFormatAspectRatio = availablePageWidth / availablePageHeight;
		// The ratio of the width/height for the graph to be printer
		var graphAspectRatio = graphWidth / graphHeight;
		
		// The ratio of horizontal pages / vertical pages for this 
		// graph to maintain its aspect ratio on this page format
		var pagesAspectRatio = graphAspectRatio / pageFormatAspectRatio;
		
		// Factor the square root of the page count up and down 
		// by the pages aspect ratio to obtain a horizontal and 
		// vertical page count that adds up to the page count
		// and has the correct aspect ratio
		var pageRoot = Math.sqrt(pageCount);
		var pagesAspectRatioSqrt = Math.sqrt(pagesAspectRatio);
		var numRowPages = pageRoot * pagesAspectRatioSqrt;
		var numColumnPages = pageRoot / pagesAspectRatioSqrt;

		// These value are rarely more than 2 rounding downs away from
		// a total that meets the page count. In cases of one being less 
		// than 1 page, the other value can be too high and take more iterations 
		// In this case, just change that value to be the page count, since 
		// we know the other value is 1
		if (numRowPages < 1 && numColumnPages > pageCount)
		{
			var scaleChange = numColumnPages / pageCount;
			numColumnPages = pageCount;
			numRowPages /= scaleChange;
		}
		
		if (numColumnPages < 1 && numRowPages > pageCount)
		{
			var scaleChange = numRowPages / pageCount;
			numRowPages = pageCount;
			numColumnPages /= scaleChange;
		}		

		var currentTotalPages = Math.ceil(numRowPages) * Math.ceil(numColumnPages);

		var numLoops = 0;
		
		// Iterate through while the rounded up number of pages comes to
		// a total greater than the required number
		while (currentTotalPages > pageCount)
		{
			// Round down the page count (rows or columns) that is
			// closest to its next integer down in percentage terms.
			// i.e. Reduce the page total by reducing the total
			// page area by the least possible amount

			var roundRowDownProportion = Math.floor(numRowPages) / numRowPages;
			var roundColumnDownProportion = Math.floor(numColumnPages) / numColumnPages;
			
			// If the round down proportion is, work out the proportion to
			// round down to 1 page less
			if (roundRowDownProportion == 1)
			{
				roundRowDownProportion = Math.floor(numRowPages-1) / numRowPages;
			}
			if (roundColumnDownProportion == 1)
			{
				roundColumnDownProportion = Math.floor(numColumnPages-1) / numColumnPages;
			}
			
			// Check which rounding down is smaller, but in the case of very small roundings
			// try the other dimension instead
			var scaleChange = 1;
			
			// Use the higher of the two values
			if (roundRowDownProportion > roundColumnDownProportion)
			{
				scaleChange = roundRowDownProportion;
			}
			else
			{
				scaleChange = roundColumnDownProportion;
			}

			numRowPages = numRowPages * scaleChange;
			numColumnPages = numColumnPages * scaleChange;
			currentTotalPages = Math.ceil(numRowPages) * Math.ceil(numColumnPages);
			
			numLoops++;
			
			if (numLoops > 10)
			{
				break;
			}
		}

		// Work out the scale from the number of row pages required
		// The column pages will give the same value
		var posterWidth = availablePageWidth * numRowPages;
		scale = posterWidth / graphWidth;
		
		// Allow for rounding errors
		return scale * 0.99999;
	},
	
	/**
	 * Function: show
	 * 
	 * Copies the styles and the markup from the graph's container into the
	 * given document and removes all cursor styles. The document is returned.
	 * 
	 * This function should be called from within the document with the graph.
	 * If you experience problems with missing stylesheets in IE then try adding
	 * the domain to the trusted sites.
	 * 
	 * Parameters:
	 * 
	 * graph - <mxGraph> to be copied.
	 * doc - Document where the new graph is created.
	 * x0 - X-coordinate of the graph view origin. Default is 0.
	 * y0 - Y-coordinate of the graph view origin. Default is 0.
	 * w - Optional width of the graph view.
	 * h - Optional height of the graph view.
	 */
	show: function(graph, doc, x0, y0, w, h)
	{
		x0 = (x0 != null) ? x0 : 0;
		y0 = (y0 != null) ? y0 : 0;
		
		if (doc == null)
		{
			var wnd = window.open();
			doc = wnd.document;
		}
		else
		{
			doc.open();
		}

		var bounds = graph.getGraphBounds();
		var dx = Math.ceil(x0 - bounds.x);
		var dy = Math.ceil(y0 - bounds.y);
		
		if (w == null)
		{
			w = Math.ceil(bounds.width + x0) + Math.ceil(Math.ceil(bounds.x) - bounds.x);
		}
		
		if (h == null)
		{
			h = Math.ceil(bounds.height + y0) + Math.ceil(Math.ceil(bounds.y) - bounds.y);
		}
		
		doc.writeln('<html><head>');

		var base = document.getElementsByTagName('base');

		for (var i = 0; i < base.length; i++)
		{
			doc.writeln(mxUtils.getOuterHtml(base[i]));
		}

		var links = document.getElementsByTagName('link');

		for (var i = 0; i < links.length; i++)
		{
			doc.writeln(mxUtils.getOuterHtml(links[i]));
		}

		var styles = document.getElementsByTagName('style');

		for (var i = 0; i < styles.length; i++)
		{
			doc.writeln(mxUtils.getOuterHtml(styles[i]));
		}

		doc.writeln('</head><body style="margin:0px;"></body></html>');
		doc.close();

		var outer = doc.createElement('div');
		outer.position = 'absolute';
		outer.overflow = 'hidden';
		outer.style.width = w + 'px';
		outer.style.height = h + 'px';

		// Required for HTML labels if foreignObjects are disabled
		var div = doc.createElement('div');
		div.style.position = 'absolute';
		div.style.left = dx + 'px';
		div.style.top = dy + 'px';

		var node = graph.container.firstChild;
		var svg = null;

		while (node != null)
		{
			var clone = node.cloneNode(true);

			if (node == graph.view.drawPane.ownerSVGElement)
			{
				outer.appendChild(clone);
				svg = clone;
			}
			else
			{
				div.appendChild(clone);
			}

			node = node.nextSibling;
		}

		doc.body.appendChild(outer);

		if (div.firstChild != null)
		{
			doc.body.appendChild(div);
		}

		if (svg != null)
		{
			svg.style.minWidth = '';
			svg.style.minHeight = '';
			svg.firstChild.setAttribute('transform', 'translate(' + dx + ',' + dy + ')');
		}
		
		mxUtils.removeCursors(doc.body);
	
		return doc;
	},
	
	/**
	 * Function: printScreen
	 * 
	 * Prints the specified graph using a new window and the built-in print
	 * dialog.
	 * 
	 * This function should be called from within the document with the graph.
	 * 
	 * Parameters:
	 * 
	 * graph - <mxGraph> to be printed.
	 */
	printScreen: function(graph)
	{
		var wnd = window.open();
		mxUtils.show(graph, wnd.document);
		
		var print = function()
		{
			wnd.focus();
			wnd.print();
			wnd.close();
		};
		
		// Workaround for Google Chrome which needs a bit of a
		// delay in order to render the SVG contents
		if (mxClient.IS_GC)
		{
			wnd.setTimeout(print, 500);
		}
		else
		{
			print();
		}
	},
	
	/**
	 * Function: popup
	 * 
	 * Shows the specified text content in a new <mxWindow> or a new browser
	 * window if isInternalWindow is false.
	 * 
	 * Parameters:
	 * 
	 * content - String that specifies the text to be displayed.
	 * isInternalWindow - Optional boolean indicating if an mxWindow should be
	 * used instead of a new browser window. Default is false.
	 */
	popup: function(content, isInternalWindow)
	{
	   	if (isInternalWindow)
	   	{
			var div = document.createElement('div');
			
			div.style.overflow = 'scroll';
			div.style.width = '636px';
			div.style.height = '460px';
			
			var pre = document.createElement('pre');
		    pre.innerHTML = mxUtils.htmlEntities(content, false).
		    	replace(/\n/g,'<br>').replace(/ /g, '&nbsp;');
			
			div.appendChild(pre);
			
			var w = document.body.clientWidth;
			var h = Math.max(document.body.clientHeight || 0, document.documentElement.clientHeight)
			var wnd = new mxWindow('Popup Window', div,
				w/2-320, h/2-240, 640, 480, false, true);

			wnd.setClosable(true);
			wnd.setVisible(true);
		}
		else
		{
			// Wraps up the XML content in a textarea
			if (mxClient.IS_NS)
			{
			    var wnd = window.open();
				wnd.document.writeln('<pre>'+mxUtils.htmlEntities(content)+'</pre');
			   	wnd.document.close();
			}
			else
			{
			    var wnd = window.open();
			    var pre = wnd.document.createElement('pre');
			    pre.innerHTML = mxUtils.htmlEntities(content, false).
			    	replace(/\n/g,'<br>').replace(/ /g, '&nbsp;');
			   	wnd.document.body.appendChild(pre);
			}
	   	}
	},
	
	/**
	 * Function: alert
	 * 
	 * Displayss the given alert in a new dialog. This implementation uses the
	 * built-in alert function. This is used to display validation errors when
	 * connections cannot be changed or created.
	 * 
	 * Parameters:
	 * 
	 * message - String specifying the message to be displayed.
	 */
	alert: function(message)
	{
		alert(message);
	},
	
	/**
	 * Function: prompt
	 * 
	 * Displays the given message in a prompt dialog. This implementation uses
	 * the built-in prompt function.
	 * 
	 * Parameters:
	 * 
	 * message - String specifying the message to be displayed.
	 * defaultValue - Optional string specifying the default value.
	 */
	prompt: function(message, defaultValue)
	{
		return prompt(message, (defaultValue != null) ? defaultValue : '');
	},
	
	/**
	 * Function: confirm
	 * 
	 * Displays the given message in a confirm dialog. This implementation uses
	 * the built-in confirm function.
	 * 
	 * Parameters:
	 * 
	 * message - String specifying the message to be displayed.
	 */
	confirm: function(message)
	{
		return confirm(message);
	},

	/**
	 * Function: error
	 * 
	 * Displays the given error message in a new <mxWindow> of the given width.
	 * If close is true then an additional close button is added to the window.
	 * The optional icon specifies the icon to be used for the window. Default
	 * is <mxUtils.errorImage>.
	 * 
	 * Parameters:
	 * 
	 * message - String specifying the message to be displayed.
	 * width - Integer specifying the width of the window.
	 * close - Optional boolean indicating whether to add a close button.
	 * icon - Optional icon for the window decoration.
	 */
	error: function(message, width, close, icon)
	{
		var div = document.createElement('div');
		div.style.padding = '20px';

		var img = document.createElement('img');
		img.setAttribute('src', icon || mxUtils.errorImage);
		img.setAttribute('valign', 'bottom');
		img.style.verticalAlign = 'middle';
		div.appendChild(img);

		div.appendChild(document.createTextNode('\u00a0')); // &nbsp;
		div.appendChild(document.createTextNode('\u00a0')); // &nbsp;
		div.appendChild(document.createTextNode('\u00a0')); // &nbsp;
		mxUtils.write(div, message);

		var w = document.body.clientWidth;
		var h = (document.body.clientHeight || document.documentElement.clientHeight);
		var warn = new mxWindow(mxResources.get(mxUtils.errorResource) ||
			mxUtils.errorResource, div, (w-width)/2, h/4, width, null,
			false, true);

		if (close)
		{
			mxUtils.br(div);
			
			var tmp = document.createElement('p');
			var button = document.createElement('button');

			button.setAttribute('style', 'float:right');

			mxEvent.addListener(button, 'click', function(evt)
			{
				warn.destroy();
			});

			mxUtils.write(button, mxResources.get(mxUtils.closeResource) ||
				mxUtils.closeResource);
			
			tmp.appendChild(button);
			div.appendChild(tmp);
			
			mxUtils.br(div);
			
			warn.setClosable(true);
		}
		
		warn.setVisible(true);
		
		return warn;
	},

	/**
	 * Function: makeDraggable
	 * 
	 * Configures the given DOM element to act as a drag source for the
	 * specified graph. Returns a a new <mxDragSource>. If
	 * <mxDragSource.guideEnabled> is enabled then the x and y arguments must
	 * be used in funct to match the preview location.
	 * 
	 * Example:
	 * 
	 * (code)
	 * var funct = function(graph, evt, cell, x, y)
	 * {
	 *   if (graph.canImportCell(cell))
	 *   {
	 *     var parent = graph.getDefaultParent();
	 *     var vertex = null;
	 *     
	 *     graph.getModel().beginUpdate();
	 *     try
	 *     {
	 * 	     vertex = graph.insertVertex(parent, null, 'Hello', x, y, 80, 30);
	 *     }
	 *     finally
	 *     {
	 *       graph.getModel().endUpdate();
	 *     }
	 *
	 *     graph.setSelectionCell(vertex);
	 *   }
	 * }
	 * 
	 * var img = document.createElement('img');
	 * img.setAttribute('src', 'editors/images/rectangle.gif');
	 * img.style.position = 'absolute';
	 * img.style.left = '0px';
	 * img.style.top = '0px';
	 * img.style.width = '16px';
	 * img.style.height = '16px';
	 * 
	 * var dragImage = img.cloneNode(true);
	 * dragImage.style.width = '32px';
	 * dragImage.style.height = '32px';
	 * mxUtils.makeDraggable(img, graph, funct, dragImage);
	 * document.body.appendChild(img);
	 * (end)
	 * 
	 * Parameters:
	 * 
	 * element - DOM element to make draggable.
	 * graphF - <mxGraph> that acts as the drop target or a function that takes a
	 * mouse event and returns the current <mxGraph>.
	 * funct - Function to execute on a successful drop.
	 * dragElement - Optional DOM node to be used for the drag preview.
	 * dx - Optional horizontal offset between the cursor and the drag
	 * preview.
	 * dy - Optional vertical offset between the cursor and the drag
	 * preview.
	 * autoscroll - Optional boolean that specifies if autoscroll should be
	 * used. Default is mxGraph.autoscroll.
	 * scalePreview - Optional boolean that specifies if the preview element
	 * should be scaled according to the graph scale. If this is true, then
	 * the offsets will also be scaled. Default is false.
	 * highlightDropTargets - Optional boolean that specifies if dropTargets
	 * should be highlighted. Default is true.
	 * getDropTarget - Optional function to return the drop target for a given
	 * location (x, y). Default is mxGraph.getCellAt.
	 */
	makeDraggable: function(element, graphF, funct, dragElement, dx, dy, autoscroll,
			scalePreview, highlightDropTargets, getDropTarget)
	{
		var dragSource = new mxDragSource(element, funct);
		dragSource.dragOffset = new mxPoint((dx != null) ? dx : 0,
			(dy != null) ? dy : mxConstants.TOOLTIP_VERTICAL_OFFSET);
		dragSource.autoscroll = autoscroll;
		
		// Cannot enable this by default. This needs to be enabled in the caller
		// if the funct argument uses the new x- and y-arguments.
		dragSource.setGuidesEnabled(false);
		
		if (highlightDropTargets != null)
		{
			dragSource.highlightDropTargets = highlightDropTargets;
		}
		
		// Overrides function to find drop target cell
		if (getDropTarget != null)
		{
			dragSource.getDropTarget = getDropTarget;
		}
		
		// Overrides function to get current graph
		dragSource.getGraphForEvent = function(evt)
		{
			return (typeof(graphF) == 'function') ? graphF(evt) : graphF;
		};
		
		// Translates switches into dragSource customizations
		if (dragElement != null)
		{
			dragSource.createDragElement = function()
			{
				return dragElement.cloneNode(true);
			};
			
			if (scalePreview)
			{
				dragSource.createPreviewElement = function(graph)
				{
					var elt = dragElement.cloneNode(true);

					var w = parseInt(elt.style.width);
					var h = parseInt(elt.style.height);
					elt.style.width = Math.round(w * graph.view.scale) + 'px';
					elt.style.height = Math.round(h * graph.view.scale) + 'px';
					
					return elt;
				};
			}
		}
		
		return dragSource;
	},

	/**
	 * Function: isVerticalTextDirection
	 *
	 * Returns true if the given text direction is a vertical writing mode,
	 * ie. starts with 'vertical-'.
	 *
	 * Parameters:
	 *
	 * dir - Text direction to check.
	 */
	isVerticalTextDirection: function(dir)
	{
		return dir != null && typeof dir === 'string' && dir.substring(0, 9) == 'vertical-';
	},

	/**
	 * Function: canConvertHtmlToSvg
	 *
	 * Returns true if the given HTML label can be converted to native SVG
	 * text elements. This is a dry-run of <convertHtmlToSvg> on the parsed
	 * value where the output is discarded, so this check cannot diverge
	 * from the actual conversion.
	 *
	 * Parameters:
	 *
	 * value - String that contains the HTML markup of the label.
	 * opts - Optional settings, see <convertHtmlToSvg>.
	 */
	canConvertHtmlToSvg: function(value, opts)
	{
		var div = document.createElement('div');
		div.innerHTML = (value != null) ? value : '';

		return mxUtils.convertHtmlToSvg(div, null, null, opts);
	},

	/**
	 * Function: convertHtmlToSvg
	 *
	 * Converts the child nodes of the given HTML element to SVG text and
	 * tspan elements and returns true if the conversion was possible. This
	 * is used by <mxSvgCanvas2D.text> to render HTML labels as native SVG
	 * (where false means the caller should fall back to foreignObject) and
	 * by the format panel to check if the conversion is possible. If text
	 * or offset are null then throwaway nodes are used, ie. the function
	 * performs a dry-run that checks if the content can be converted.
	 *
	 * Parameters:
	 *
	 * elt - HTML element whose child nodes are converted.
	 * text - Optional SVG text element to add the result to. For block
	 * content the resulting text elements are added as children and should
	 * be moved to a group element by the caller (see offset.textHeight).
	 * offset - Optional <mxPoint> that receives the resulting offsets,
	 * where offset.textHeight is set for multiline (block) content.
	 * opts - Optional object with the following settings:
	 *
	 * dir - Text direction of the label. Vertical writing modes are not
	 * supported by the SVG text conversion (see mxText.js) so this function
	 * returns false for those and the caller should fall back to
	 * foreignObject, which does support them.
	 * fontSize - Base font size. Default is <mxConstants.DEFAULT_FONTSIZE>.
	 * fontScale - Optional scale for explicit font sizes.
	 * createElement - Optional function that returns a new SVG element for
	 * the given tag name. Default uses the current document. Canvases pass
	 * their own implementation so that elements are created in the document
	 * that owns the canvas root (eg. for exports).
	 */
	convertHtmlToSvg: function(elt, text, offset, opts)
	{
		opts = {
			dir: (opts != null) ? opts.dir : null,
			fontScale: (opts != null) ? opts.fontScale : null,
			fontSize: (opts != null && opts.fontSize != null) ?
				opts.fontSize : mxConstants.DEFAULT_FONTSIZE,
			createElement: (opts != null && opts.createElement != null) ?
				opts.createElement : function(tagName)
				{
					return document.createElementNS(mxConstants.NS_SVG, tagName);
				}
		};

		// Vertical writing-mode is not supported by the SVG text conversion
		// (see mxText.js), callers fall back to foreignObject which does
		if (mxUtils.isVerticalTextDirection(opts.dir))
		{
			return false;
		}

		// Uses throwaway nodes for dry-runs
		text = (text != null) ? text : opts.createElement('text');
		offset = (offset != null) ? offset : new mxPoint(0, 0);
		var result = true;

		if (elt != null)
		{
			// Checks if any child is a block element
			if (mxUtils.containsBlockChild(elt))
			{
				result = mxUtils.convertHtmlBlocksToSvg(elt, text, offset, opts);
			}
			else if (mxUtils.containsBrElement(elt))
			{
				result = mxUtils.convertHtmlWithBreaksToSvg(elt, text, offset,
					opts.fontScale, opts);
			}
			else
			{
				result = mxUtils.convertHtmlInlineToSvg(elt, text, offset,
					opts.fontScale, null, opts);
			}
		}

		return result;
	},

	/**
	 * Function: getBlockElementStyle
	 *
	 * Returns default style properties for HTML block elements.
	 */
	getBlockElementStyle: function(nodeName)
	{
		switch (nodeName)
		{
			case 'H1': return {sizeFactor: 2.0, weight: 'bold', family: null, marginTop: 0.67, marginBottom: 0.67, indent: 0};
			case 'H2': return {sizeFactor: 1.5, weight: 'bold', family: null, marginTop: 0.83, marginBottom: 0.83, indent: 0};
			case 'H3': return {sizeFactor: 1.17, weight: 'bold', family: null, marginTop: 1.0, marginBottom: 1.0, indent: 0};
			case 'H4': return {sizeFactor: 1.0, weight: 'bold', family: null, marginTop: 1.33, marginBottom: 1.33, indent: 0};
			case 'H5': return {sizeFactor: 0.83, weight: 'bold', family: null, marginTop: 1.67, marginBottom: 1.67, indent: 0};
			case 'H6': return {sizeFactor: 0.67, weight: 'bold', family: null, marginTop: 2.33, marginBottom: 2.33, indent: 0};
			case 'P': return {sizeFactor: 1.0, weight: null, family: null, marginTop: 1.0, marginBottom: 1.0, indent: 0};
			case 'PRE': return {sizeFactor: 1.0, weight: null, family: 'monospace', marginTop: 1.0, marginBottom: 1.0, indent: 0};
			case 'BLOCKQUOTE': return {sizeFactor: 1.0, weight: null, family: null, marginTop: 1.0, marginBottom: 1.0, indent: 40};
			case 'DIV': return {sizeFactor: 1.0, weight: null, family: null, marginTop: 0, marginBottom: 0, indent: 0};
			default: return null;
		}
	},

	/**
	 * Function: getMaxInlineFontSize
	 *
	 * Recursively finds the maximum font size (in px) among inline children of
	 * the given element. Returns the block font size if no larger inline font
	 * is found.
	 */
	getMaxInlineFontSize: function(elt, blockFontSize)
	{
		var maxSize = blockFontSize;

		for (var i = 0; i < elt.childNodes.length; i++)
		{
			var child = elt.childNodes[i];

			if (child.nodeType == mxConstants.NODETYPE_ELEMENT && child.style != null)
			{
				var fs = child.style.fontSize;

				if (fs != null && fs != '')
				{
					if (fs.slice(-2) == 'px')
					{
						var px = parseFloat(fs);

						if (!isNaN(px))
						{
							maxSize = Math.max(maxSize, px);
						}
					}
					else if (fs.slice(-2) == 'pt')
					{
						var pt = parseFloat(fs);

						if (!isNaN(pt))
						{
							maxSize = Math.max(maxSize, pt * 4 / 3);
						}
					}
					else if (fs.slice(-2) == 'em')
					{
						var em = parseFloat(fs);

						if (!isNaN(em))
						{
							maxSize = Math.max(maxSize, em * blockFontSize);
						}
					}
					else if (fs.slice(-1) == '%')
					{
						var pct = parseFloat(fs);

						if (!isNaN(pct))
						{
							maxSize = Math.max(maxSize, pct / 100 * blockFontSize);
						}
					}
				}

				// Recurse into inline children
				var childMax = mxUtils.getMaxInlineFontSize(child, blockFontSize);
				maxSize = Math.max(maxSize, childMax);
			}
		}

		return maxSize;
	},

	/**
	 * Function: containsBlockChild
	 *
	 * Returns true if the element contains any direct block-level children.
	 */
	containsBlockChild: function(elt)
	{
		for (var i = 0; i < elt.childNodes.length; i++)
		{
			if (mxUtils.getBlockElementStyle(elt.childNodes[i].nodeName) != null)
			{
				return true;
			}
		}

		return false;
	},

	/**
	 * Function: convertHtmlBlocksToSvg
	 *
	 * Converts HTML with block elements to SVG text elements inside a group.
	 * Handles nested block elements (e.g. DIV containing DIV) by flattening
	 * them into the block flow, and treats non-whitespace text nodes between
	 * blocks as anonymous inline lines. See <convertHtmlToSvg> for opts.
	 */
	convertHtmlBlocksToSvg: function(elt, container, offset, opts)
	{
		var baseFontSize = opts.fontSize;
		var cursorY = 0;
		var prevMarginBottom = 0;
		var isFirst = true;
		var result = true;

		function processBlockInlineContent(child, blockStyle, blockFontSize, textColor)
		{
			var marginTop = blockStyle.marginTop;
			var marginBottom = blockStyle.marginBottom;

			// CSS color is fill in SVG, resolved in processChildren
			var fillColor = (textColor != null && textColor != '') ?
				mxUtils.getLightDarkColor(textColor) : null;

			if (child.style != null)
			{
				if (child.style.marginTop != '')
				{
					var mt = parseFloat(child.style.marginTop);

					if (!isNaN(mt))
					{
						if (child.style.marginTop.indexOf('px') >= 0)
						{
							marginTop = mt / blockFontSize;
						}
						else if (child.style.marginTop.indexOf('em') >= 0)
						{
							marginTop = mt;
						}
					}
				}

				if (child.style.marginBottom != '')
				{
					var mb = parseFloat(child.style.marginBottom);

					if (!isNaN(mb))
					{
						if (child.style.marginBottom.indexOf('px') >= 0)
						{
							marginBottom = mb / blockFontSize;
						}
						else if (child.style.marginBottom.indexOf('em') >= 0)
						{
							marginBottom = mb;
						}
					}
				}
			}

			// Collapses margins between adjacent blocks
			var effectiveMarginTop = marginTop * blockFontSize;

			if (isFirst)
			{
				cursorY += effectiveMarginTop;
			}
			else
			{
				var collapsed = Math.max(prevMarginBottom, effectiveMarginTop);
				cursorY += collapsed;
			}

			if (mxUtils.containsBrElement(child))
			{
				var brLines = mxUtils.splitAtBr(child);

				for (var li = 0; li < brLines.length && result; li++)
				{
					var lineNodes = brLines[li];
					var tempContainer = document.createElement('span');

					for (var ln = 0; ln < lineNodes.length; ln++)
					{
						tempContainer.appendChild(lineNodes[ln]);
					}

					var lineFontSize = mxUtils.getMaxInlineFontSize(tempContainer, blockFontSize);
					cursorY += lineFontSize;

					var textEl = opts.createElement('text');
					textEl.setAttribute('y', mxUtils.format(cursorY));
					textEl.setAttribute('data-line-font-size', lineFontSize);

					if (blockStyle.sizeFactor != 1.0)
					{
						textEl.setAttribute('font-size', blockFontSize + 'px');
					}

					if (blockStyle.weight != null)
					{
						textEl.setAttribute('font-weight', blockStyle.weight);
					}

					if (blockStyle.family != null)
					{
						textEl.setAttribute('font-family', blockStyle.family);
					}

					if (blockStyle.indent > 0)
					{
						textEl.setAttribute('dx', blockStyle.indent);
					}

					if (fillColor != null)
					{
						textEl.setAttribute('fill', fillColor.light);
						textEl.style.fill = fillColor.cssText;
					}

					var inlineOffset = new mxPoint(0, 0);

					if (lineNodes.length > 0)
					{
						result = mxUtils.convertHtmlInlineToSvg(tempContainer, textEl,
							inlineOffset, 1, blockFontSize, opts);
					}

					container.appendChild(textEl);

					var lineDescender = lineFontSize * (mxConstants.LINE_HEIGHT - 1);
					lineDescender += mxUtils.getSupSubLineExpansion(lineFontSize,
						inlineOffset.supDyPx, inlineOffset.subDyPx);
					cursorY += lineDescender;
				}
			}
			else
			{
				var lineFontSize = mxUtils.getMaxInlineFontSize(child, blockFontSize);
				cursorY += lineFontSize;

				var textEl = opts.createElement('text');
				textEl.setAttribute('y', mxUtils.format(cursorY));
				textEl.setAttribute('data-line-font-size', lineFontSize);

				if (blockStyle.sizeFactor != 1.0)
				{
					textEl.setAttribute('font-size', blockFontSize + 'px');
				}

				if (blockStyle.weight != null)
				{
					textEl.setAttribute('font-weight', blockStyle.weight);
				}

				if (blockStyle.family != null)
				{
					textEl.setAttribute('font-family', blockStyle.family);
				}

				if (blockStyle.indent > 0)
				{
					textEl.setAttribute('dx', blockStyle.indent);
				}

				if (fillColor != null)
				{
					textEl.setAttribute('fill', fillColor.light);
					textEl.style.fill = fillColor.cssText;
				}

				var inlineOffset = new mxPoint(0, 0);
				result = mxUtils.convertHtmlInlineToSvg(child, textEl,
					inlineOffset, 1, blockFontSize, opts);

				container.appendChild(textEl);

				var lineDescender = lineFontSize * (mxConstants.LINE_HEIGHT - 1);
				lineDescender += mxUtils.getSupSubLineExpansion(lineFontSize,
					inlineOffset.supDyPx, inlineOffset.subDyPx,
					inlineOffset.supFontSize, inlineOffset.subFontSize);
				cursorY += lineDescender;
			}

			prevMarginBottom = marginBottom * blockFontSize;
			isFirst = false;
		}

		function isInlineNode(node)
		{
			// Non-element nodes are part of the inline flow, where comments
			// and other non-rendered node types are ignored downstream
			return node.nodeType != mxConstants.NODETYPE_ELEMENT ||
				mxUtils.getBlockElementStyle(node.nodeName) == null;
		}

		function processAnonymousInlineRun(nodes, textColor)
		{
			// CSS color is fill in SVG, inherited from the parent block
			var fillColor = (textColor != null && textColor != '') ?
				mxUtils.getLightDarkColor(textColor) : null;

			// Creates a temporary span container for the inline nodes
			var tempContainer = document.createElement('span');

			for (var k = 0; k < nodes.length; k++)
			{
				tempContainer.appendChild(nodes[k].cloneNode(true));
			}

			// Checks if any non-whitespace content exists
			var hasContent = false;

			for (var k = 0; k < tempContainer.childNodes.length; k++)
			{
				var n = tempContainer.childNodes[k];

				if (n.nodeType == mxConstants.NODETYPE_ELEMENT ||
					(n.nodeType == mxConstants.NODETYPE_TEXT &&
					mxUtils.trim(n.nodeValue).length > 0))
				{
					hasContent = true;
					break;
				}
			}

			if (!hasContent)
			{
				return;
			}

			// Handles BR elements within the anonymous inline run
			if (mxUtils.containsBrElement(tempContainer))
			{
				var brLines = mxUtils.splitAtBr(tempContainer);

				for (var li = 0; li < brLines.length && result; li++)
				{
					var lineNodes = brLines[li];
					var lineContainer = document.createElement('span');

					for (var ln = 0; ln < lineNodes.length; ln++)
					{
						lineContainer.appendChild(lineNodes[ln]);
					}

					var lineFontSize = mxUtils.getMaxInlineFontSize(lineContainer, baseFontSize);
					cursorY += lineFontSize;

					var textEl = opts.createElement('text');
					textEl.setAttribute('y', mxUtils.format(cursorY));
					textEl.setAttribute('data-line-font-size', lineFontSize);

					if (fillColor != null)
					{
						textEl.setAttribute('fill', fillColor.light);
						textEl.style.fill = fillColor.cssText;
					}

					var inlineOffset = new mxPoint(0, 0);

					if (lineNodes.length > 0)
					{
						result = mxUtils.convertHtmlInlineToSvg(lineContainer, textEl,
							inlineOffset, 1, baseFontSize, opts);
					}

					container.appendChild(textEl);

					var lineDescender = lineFontSize * (mxConstants.LINE_HEIGHT - 1);
					lineDescender += mxUtils.getSupSubLineExpansion(lineFontSize,
						inlineOffset.supDyPx, inlineOffset.subDyPx);
					cursorY += lineDescender;
				}
			}
			else
			{
				var lineFontSize = mxUtils.getMaxInlineFontSize(tempContainer, baseFontSize);
				cursorY += lineFontSize;

				var textEl = opts.createElement('text');
				textEl.setAttribute('y', mxUtils.format(cursorY));
				textEl.setAttribute('data-line-font-size', lineFontSize);

				if (fillColor != null)
				{
					textEl.setAttribute('fill', fillColor.light);
					textEl.style.fill = fillColor.cssText;
				}

				var inlineOffset = new mxPoint(0, 0);
				result = mxUtils.convertHtmlInlineToSvg(tempContainer, textEl,
					inlineOffset, 1, baseFontSize, opts);

				container.appendChild(textEl);

				var lineDescender = lineFontSize * (mxConstants.LINE_HEIGHT - 1);
				lineDescender += mxUtils.getSupSubLineExpansion(lineFontSize,
					inlineOffset.supDyPx, inlineOffset.subDyPx,
					inlineOffset.supFontSize, inlineOffset.subFontSize);
				cursorY += lineDescender;
			}

			prevMarginBottom = 0;
			isFirst = false;
		}

		function processChildren(parentElt, inheritedColor)
		{
			for (var i = 0; i < parentElt.childNodes.length && result; i++)
			{
				var child = parentElt.childNodes[i];

				// Collects consecutive inline nodes into anonymous block runs
				if (isInlineNode(child))
				{
					var inlineRun = [];

					while (i < parentElt.childNodes.length &&
						isInlineNode(parentElt.childNodes[i]))
					{
						inlineRun.push(parentElt.childNodes[i]);
						i++;
					}

					i--; // Adjust for the for-loop increment
					processAnonymousInlineRun(inlineRun, inheritedColor);
					continue;
				}

				var blockStyle = mxUtils.getBlockElementStyle(child.nodeName);

				if (blockStyle == null)
				{
					result = false;
					continue;
				}

				// Background color on block elements is not supported by the
				// conversion, so callers fall back to foreignObject
				if (child.style != null && child.style.backgroundColor != '')
				{
					result = false;
					continue;
				}

				// Resolves the effective text color of the block
				var childColor = (child.style != null && child.style.color != '') ?
					child.style.color : inheritedColor;

				// DIV with nested block children: flatten into current block flow
				if (child.nodeName == 'DIV' && mxUtils.containsBlockChild(child))
				{
					processChildren(child, childColor);
				}
				else
				{
					processBlockInlineContent(child, blockStyle,
						baseFontSize * blockStyle.sizeFactor, childColor);
				}
			}
		}

		processChildren(elt, null);

		// Stores total text height for alignment computation
		cursorY += prevMarginBottom;
		offset.textHeight = cursorY;

		return result;
	},

	/**
	 * Function: convertHtmlInlineToSvg
	 *
	 * Converts inline HTML elements to SVG tspan elements.
	 * effectiveFontSize tracks the current computed font size through nesting,
	 * used for SUP/SUB dy computation relative to the parent font size.
	 * offset.supDyPx / offset.subDyPx track the maximum SUP/SUB shift on
	 * this line for line box expansion computation.
	 * See <convertHtmlToSvg> for opts.
	 */
	convertHtmlInlineToSvg: function(elt, text, offset, fontScale, effectiveFontSize, opts)
	{
		var result = true;

		if (elt != null)
		{
			fontScale = (fontScale != null) ? fontScale : 1;
			var baseFontSize = opts.fontSize;
			effectiveFontSize = (effectiveFontSize != null) ? effectiveFontSize : baseFontSize;
			var currentDyPx = 0;

			function setCurrentDy(tspan, targetDyPx)
			{
				// Tracks absolute dy position so that shifts into and
				// out of superscript/subscript cancel exactly.
				// Uses unitless values (SVG user units) so dy scales
				// correctly with the SVG viewBox when zooming.
				if (currentDyPx != 0 || targetDyPx != 0)
				{
					tspan.setAttribute('dy', Math.round((targetDyPx - currentDyPx) * 100) / 100);
				}

				currentDyPx = targetDyPx;
			};

			for (var i = 0; i < elt.childNodes.length && result; i++)
			{
				var child = elt.childNodes[i];

				// Ignores comments and other node types not rendered in HTML
				if (child.nodeType != mxConstants.NODETYPE_TEXT &&
					child.nodeType != mxConstants.NODETYPE_ELEMENT)
				{
					continue;
				}

				var tspan = opts.createElement('tspan');
				var dyPx = 0;

				if (child.nodeType == mxConstants.NODETYPE_TEXT)
				{
					mxUtils.write(tspan, child.nodeValue);
				}
				else if (child.style.backgroundColor == '' &&
					(child.nodeName == 'SUP' || child.nodeName == 'SUB' ||
					child.nodeName == 'B' || child.nodeName == 'I' ||
					child.nodeName == 'SPAN' || child.nodeName == 'FONT' ||
					child.nodeName == 'STRIKE' || child.nodeName == 'U'))
				{
					// Uses original CSS style
					if (child.style.cssText != '')
					{
						tspan.style.cssText = child.style.cssText;
					}

					if (child.getAttribute('face') != null)
					{
						tspan.style.fontFamily = mxUtils.parseCssFontFamily(
							child.getAttribute('face'));
					}

					// CSS color is fill in SVG, color attribute (eg. on font
					// elements created by the cell editor) as fallback
					var textColor = (child.style.color != '') ?
						child.style.color : child.getAttribute('color');

					if (textColor != null && textColor != '')
					{
						var cssColor = mxUtils.getLightDarkColor(textColor);
						tspan.setAttribute('fill', cssColor.light);
						tspan.style.fill = cssColor.cssText;
						tspan.style.color = '';
					}

					var fontSize = tspan.style.fontSize || '';

					var childFontScale = fontScale;
					var childEffectiveFontSize = effectiveFontSize;

					if (child.nodeName == 'SUP' || child.nodeName == 'SUB')
					{
						if (fontSize == '')
						{
							tspan.style.fontSize = 'smaller';
							childFontScale = fontScale * 1.2;
							childEffectiveFontSize = effectiveFontSize / 1.2;
						}

						if (child.nodeName == 'SUP' && offset.y == 0)
						{
							offset.y = -0.2;
						}
						else if (child.nodeName == 'SUB')
						{
							offset.y = Math.max(offset.y, 0.15);
						}

						// Uses parent's effective font size for dy
						dyPx = (child.nodeName == 'SUP' ? -0.35 : 0.15) * effectiveFontSize;

						// Tracks extreme dy and corresponding font size for line box expansion
						if (child.nodeName == 'SUP')
						{
							if (offset.supDyPx == null || dyPx < offset.supDyPx)
							{
								offset.supDyPx = dyPx;
								offset.supFontSize = childEffectiveFontSize;
							}
						}
						else
						{
							if (offset.subDyPx == null || dyPx > offset.subDyPx)
							{
								offset.subDyPx = dyPx;
								offset.subFontSize = childEffectiveFontSize;
							}
						}
					}
					else
					{
						if (child.nodeName == 'I')
						{
							tspan.setAttribute('font-style', 'italic');
						}
						else if (child.nodeName == 'B')
						{
							tspan.setAttribute('font-weight', 'bold');
						}
						else if (child.nodeName == 'STRIKE')
						{
							tspan.setAttribute('text-decoration', 'line-through');
						}
						else if (child.nodeName == 'U')
						{
							tspan.setAttribute('text-decoration', 'underline');
						}
					}

					// Computes child effective font size from explicit font-size
					if (fontSize != '' && fontSize != 'smaller')
					{
						if (fontSize.slice(-2) == 'px')
						{
							childEffectiveFontSize = parseFloat(fontSize);
						}
						else if (fontSize.slice(-2) == 'em')
						{
							childEffectiveFontSize = parseFloat(fontSize) * effectiveFontSize;
						}
						else if (fontSize.slice(-1) == '%')
						{
							childEffectiveFontSize = parseFloat(fontSize) / 100 * effectiveFontSize;
						}
					}

					if (fontSize.slice(-2) == 'px')
					{
						tspan.style.fontSize = (parseFloat(fontSize) *
							childFontScale / baseFontSize) + 'em';
					}

					result = mxUtils.convertHtmlInlineToSvg(child, tspan, offset,
						childFontScale, childEffectiveFontSize, opts);
				}
				else
				{
					result = false;
				}

				setCurrentDy(tspan, dyPx);
				text.appendChild(tspan);
			}
		}

		return result;
	},

	/**
	 * Function: getSupSubLineExpansion
	 *
	 * Computes how much a line box expands when it contains superscript or
	 * subscript elements. In CSS, vertical-align: super/sub shifts the inline
	 * box, which can extend beyond the normal line box boundaries.
	 *
	 * supDyPx/subDyPx are the extreme dy values (negative for sup, positive for sub).
	 * supFontSize/subFontSize are the effective font sizes of those elements.
	 *
	 * Returns the additional height to add to the line's descender.
	 */
	getSupSubLineExpansion: function(lineFontSize, supDyPx, subDyPx, supFontSize, subFontSize)
	{
		var expansion = 0;

		if (supDyPx != null && supDyPx < 0)
		{
			// The sup's inline box extends above the normal line box.
			// Sup inline top relative to baseline = dy - supFontSize
			// Normal inline top relative to baseline = -lineFontSize
			// In CSS, half the leading is distributed above the baseline,
			// providing extra space for superscripts without expanding the line.
			// Expansion above = max(0, normalTop - supTop - halfLeading)
			var sfz = supFontSize || (lineFontSize / 1.2);
			var halfLeading = lineFontSize * (mxConstants.LINE_HEIGHT - 1) / 2;
			expansion = Math.max(0, sfz - lineFontSize - supDyPx - halfLeading);
		}

		if (subDyPx != null && subDyPx > 0)
		{
			// The sub's inline box extends below the normal line box.
			// Sub inline bottom relative to baseline = dy + subFontSize * (LINE_HEIGHT - 1)
			// Normal inline bottom = lineFontSize * (LINE_HEIGHT - 1)
			var sfz = subFontSize || (lineFontSize / 1.2);
			var subBottom = subDyPx + sfz * (mxConstants.LINE_HEIGHT - 1);
			var normalBottom = lineFontSize * (mxConstants.LINE_HEIGHT - 1);
			expansion = Math.max(expansion, subBottom - normalBottom);
		}

		return expansion;
	},

	/**
	 * Function: containsBrElement
	 *
	 * Returns true if the element contains any BR elements at any depth.
	 */
	containsBrElement: function(elt)
	{
		for (var i = 0; i < elt.childNodes.length; i++)
		{
			var child = elt.childNodes[i];

			if (child.nodeName == 'BR')
			{
				return true;
			}

			if (child.nodeType == mxConstants.NODETYPE_ELEMENT &&
				mxUtils.containsBrElement(child))
			{
				return true;
			}
		}

		return false;
	},

	/**
	 * Function: splitAtBr
	 *
	 * Splits the children of the given element at BR boundaries. Returns an
	 * array of arrays, where each inner array contains cloned DOM nodes
	 * forming one line. Handles BR elements nested inside inline formatting
	 * elements by cloning the parent wrapper for each sub-line.
	 */
	splitAtBr: function(elt)
	{
		var lines = [[]];

		for (var i = 0; i < elt.childNodes.length; i++)
		{
			var child = elt.childNodes[i];

			if (child.nodeName == 'BR')
			{
				lines.push([]);
			}
			else if (child.nodeType == mxConstants.NODETYPE_TEXT)
			{
				lines[lines.length - 1].push(child.cloneNode(true));
			}
			else if (child.nodeType == mxConstants.NODETYPE_ELEMENT)
			{
				if (mxUtils.containsBrElement(child))
				{
					var subLines = mxUtils.splitAtBr(child);

					for (var j = 0; j < subLines.length; j++)
					{
						if (j > 0)
						{
							lines.push([]);
						}

						if (subLines[j].length > 0)
						{
							var wrapper = child.cloneNode(false);

							for (var k = 0; k < subLines[j].length; k++)
							{
								wrapper.appendChild(subLines[j][k]);
							}

							lines[lines.length - 1].push(wrapper);
						}
					}
				}
				else
				{
					lines[lines.length - 1].push(child.cloneNode(true));
				}
			}
		}

		return lines;
	},

	/**
	 * Function: convertHtmlWithBreaksToSvg
	 *
	 * Converts inline HTML content containing BR elements to multiple SVG
	 * text elements, one per line. Sets offset.textHeight for alignment.
	 * See <convertHtmlToSvg> for opts.
	 */
	convertHtmlWithBreaksToSvg: function(elt, container, offset, fontScale, opts)
	{
		var result = true;
		var baseFontSize = opts.fontSize;
		var lines = mxUtils.splitAtBr(elt);
		var cursorY = 0;

		for (var i = 0; i < lines.length && result; i++)
		{
			var lineNodes = lines[i];
			var tempContainer = document.createElement('span');

			for (var j = 0; j < lineNodes.length; j++)
			{
				tempContainer.appendChild(lineNodes[j]);
			}

			var lineFontSize = mxUtils.getMaxInlineFontSize(tempContainer, baseFontSize);
			cursorY += lineFontSize;

			var textEl = opts.createElement('text');
			textEl.setAttribute('y', mxUtils.format(cursorY));
			textEl.setAttribute('data-line-font-size', lineFontSize);

			var inlineOffset = new mxPoint(0, 0);

			if (lineNodes.length > 0)
			{
				result = mxUtils.convertHtmlInlineToSvg(tempContainer, textEl,
					inlineOffset, fontScale || 1, null, opts);
			}

			container.appendChild(textEl);

			var lineDescender = lineFontSize * (mxConstants.LINE_HEIGHT - 1);
			lineDescender += mxUtils.getSupSubLineExpansion(lineFontSize,
				inlineOffset.supDyPx, inlineOffset.subDyPx);
			cursorY += lineDescender;
		}

		offset.textHeight = cursorY;

		return result;
	},

	/**
	 * Function: format
	 *
	 * Rounds all numbers to 2 decimal points.
	 */
	format: function(value)
	{
		return parseFloat(parseFloat(value).toFixed(2));
	}
};

;
// ---- mxgraph/src/util/mxEventObject.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxEventObject
 * 
 * The mxEventObject is a wrapper for all properties of a single event.
 * Additionally, it also offers functions to consume the event and check if it
 * was consumed as follows:
 * 
 * (code)
 * evt.consume();
 * INV: evt.isConsumed() == true
 * (end)
 * 
 * Constructor: mxEventObject
 *
 * Constructs a new event object with the specified name. An optional
 * sequence of key, value pairs can be appended to define properties.
 * 
 * Example:
 *
 * (code)
 * new mxEventObject("eventName", key1, val1, .., keyN, valN)
 * (end)
 */
function mxEventObject(name)
{
	this.name = name;
	this.properties = [];
	
	for (var i = 1; i < arguments.length; i += 2)
	{
		if (arguments[i + 1] != null)
		{
			this.properties[arguments[i]] = arguments[i + 1];
		}
	}
};

/**
 * Variable: name
 *
 * Holds the name.
 */
mxEventObject.prototype.name = null;

/**
 * Variable: properties
 *
 * Holds the properties as an associative array.
 */
mxEventObject.prototype.properties = null;

/**
 * Variable: consumed
 *
 * Holds the consumed state. Default is false.
 */
mxEventObject.prototype.consumed = false;

/**
 * Function: getName
 * 
 * Returns <name>.
 */
mxEventObject.prototype.getName = function()
{
	return this.name;
};

/**
 * Function: getProperties
 * 
 * Returns <properties>.
 */
mxEventObject.prototype.getProperties = function()
{
	return this.properties;
};

/**
 * Function: getProperty
 * 
 * Returns the property for the given key.
 */
mxEventObject.prototype.getProperty = function(key)
{
	return this.properties[key];
};

/**
 * Function: isConsumed
 *
 * Returns true if the event has been consumed.
 */
mxEventObject.prototype.isConsumed = function()
{
	return this.consumed;
};

/**
 * Function: consume
 *
 * Consumes the event.
 */
mxEventObject.prototype.consume = function()
{
	this.consumed = true;
};

;
// ---- mxgraph/src/util/mxEventSource.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxEventSource
 *
 * Base class for objects that dispatch named events. To create a subclass that
 * inherits from mxEventSource, the following code is used.
 *
 * (code)
 * function MyClass() { };
 *
 * MyClass.prototype = new mxEventSource();
 * MyClass.prototype.constructor = MyClass;
 * (end)
 *
 * Known Subclasses:
 *
 * <mxGraphModel>, <mxGraph>, <mxGraphView>, <mxEditor>, <mxCellOverlay>,
 * <mxToolbar>, <mxWindow>
 * 
 * Constructor: mxEventSource
 *
 * Constructs a new event source.
 */
function mxEventSource(eventSource)
{
	this.setEventSource(eventSource);
};

/**
 * Variable: eventListeners
 *
 * Holds the event names and associated listeners in an array. The array
 * contains the event name followed by the respective listener for each
 * registered listener.
 */
mxEventSource.prototype.eventListeners = null;

/**
 * Variable: removedListeners
 *
 * <mxDictionary> of the listeners that <removeListener> collected to remove
 * them in one pass, or null. See <beginRemoveListeners>.
 */
mxEventSource.prototype.removedListeners = null;

/**
 * Variable: removedListenerCount
 *
 * Number of calls of <removeListener> collected in <removedListeners>.
 */
mxEventSource.prototype.removedListenerCount = 0;

/**
 * Variable: eventsEnabled
 *
 * Specifies if events can be fired. Default is true.
 */
mxEventSource.prototype.eventsEnabled = true;

/**
 * Variable: eventSource
 *
 * Optional source for events. Default is null.
 */
mxEventSource.prototype.eventSource = null;

/**
 * Function: isEventsEnabled
 * 
 * Returns <eventsEnabled>.
 */
mxEventSource.prototype.isEventsEnabled = function()
{
	return this.eventsEnabled;
};

/**
 * Function: setEventsEnabled
 * 
 * Sets <eventsEnabled>.
 */
mxEventSource.prototype.setEventsEnabled = function(value)
{
	this.eventsEnabled = value;
};

/**
 * Function: getEventSource
 * 
 * Returns <eventSource>.
 */
mxEventSource.prototype.getEventSource = function()
{
	return this.eventSource;
};

/**
 * Function: setEventSource
 * 
 * Sets <eventSource>.
 */
mxEventSource.prototype.setEventSource = function(value)
{
	this.eventSource = value;
};

/**
 * Function: addListener
 *
 * Binds the specified function to the given event name. If no event name
 * is given, then the listener is registered for all events.
 * 
 * The parameters of the listener are the sender and an <mxEventObject>.
 */
mxEventSource.prototype.addListener = function(name, funct)
{
	// Removes the listener before it is added again
	if (this.removedListeners != null && this.removedListeners.get(funct))
	{
		this.removeCollectedListeners();
	}

	if (this.eventListeners == null)
	{
		this.eventListeners = [];
	}
	
	this.eventListeners.push(name);
	this.eventListeners.push(funct);
};

/**
 * Function: removeListener
 *
 * Removes all occurrences of the given listener from <eventListeners>.
 */
mxEventSource.prototype.removeListener = function(funct)
{
	if (this.removedListeners != null)
	{
		this.removedListeners.put(funct, true);
		this.removedListenerCount++;
	}
	else if (this.eventListeners != null)
	{
		var i = 0;
		
		while (i < this.eventListeners.length)
		{
			if (this.eventListeners[i+1] == funct)
			{
				this.eventListeners.splice(i, 2);
			}
			else
			{
				i += 2;
			}
		}
	}
};

/**
 * Function: beginRemoveListeners
 *
 * Collects the listeners that <removeListener> removes until
 * <endRemoveListeners> removes all occurrences of them in one pass, which
 * takes linear time for many listeners. Collected listeners are removed
 * before <fireEvent> and before they are added again, and listeners removed
 * while an event is fired are removed at once, so the same listeners are
 * called as without collecting. Only <eventListeners> keeps the collected
 * listeners until then.
 */
mxEventSource.prototype.beginRemoveListeners = function()
{
	if (this.removedListeners == null)
	{
		this.removedListeners = new mxDictionary();
		this.removedListenerCount = 0;
	}
};

/**
 * Function: endRemoveListeners
 *
 * Removes the listeners collected since <beginRemoveListeners>.
 */
mxEventSource.prototype.endRemoveListeners = function()
{
	this.removeCollectedListeners();
	this.removedListeners = null;
};

/**
 * Function: removeCollectedListeners
 *
 * Removes all occurrences of the listeners in <removedListeners> from
 * <eventListeners> in one pass.
 */
mxEventSource.prototype.removeCollectedListeners = function()
{
	if (this.removedListenerCount > 0)
	{
		var remove = this.removedListeners;
		this.removedListeners = new mxDictionary();
		this.removedListenerCount = 0;

		if (this.eventListeners != null)
		{
			var j = 0;

			for (var i = 0; i < this.eventListeners.length; i += 2)
			{
				if (!remove.get(this.eventListeners[i + 1]))
				{
					this.eventListeners[j++] = this.eventListeners[i];
					this.eventListeners[j++] = this.eventListeners[i + 1];
				}
			}

			this.eventListeners.length = j;
		}
	}
};

/**
 * Function: fireEvent
 *
 * Dispatches the given event to the listeners which are registered for
 * the event. The sender argument is optional. The current execution scope
 * ("this") is used for the listener invocation (see <mxUtils.bind>).
 *
 * Example:
 *
 * (code)
 * fireEvent(new mxEventObject("eventName", key1, val1, .., keyN, valN))
 * (end)
 * 
 * Parameters:
 *
 * evt - <mxEventObject> that represents the event.
 * sender - Optional sender to be passed to the listener. Default value is
 * the return value of <getEventSource>.
 */
mxEventSource.prototype.fireEvent = function(evt, sender)
{
	// Listeners removed by listeners are removed at once (see beginRemoveListeners)
	this.removeCollectedListeners();
	var removed = this.removedListeners;
	this.removedListeners = null;

	if (this.eventListeners != null && this.isEventsEnabled())
	{
		if (evt == null)
		{
			evt = new mxEventObject();
		}
		
		if (sender == null)
		{
			sender = this.getEventSource();
		}

		if (sender == null)
		{
			sender = this;
		}

		for (var i = 0; i < this.eventListeners.length; i += 2)
		{
			var listen = this.eventListeners[i];
			
			if (listen == null || listen == evt.getName())
			{
				// Workaround for closure compiler bug where args are
				// null in listeners for FF if an array var is used
				this.eventListeners[i+1].apply(this, [sender, evt]);
			}
		}
	}

	this.removedListeners = removed;
};

;
// ---- mxgraph/src/util/mxUrlConverter.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 *
 * Class: mxUrlConverter
 * 
 * Converts relative and absolute URLs to absolute URLs with protocol and domain.
 */
var mxUrlConverter = function()
{
	// Empty constructor
};

/**
 * Variable: enabled
 * 
 * Specifies if the converter is enabled. Default is true.
 */
mxUrlConverter.prototype.enabled = true;

/**
 * Variable: baseUrl
 * 
 * Specifies the base URL to be used as a prefix for relative URLs.
 */
mxUrlConverter.prototype.baseUrl = null;

/**
 * Variable: baseDomain
 * 
 * Specifies the base domain to be used as a prefix for absolute URLs.
 */
mxUrlConverter.prototype.baseDomain = null;

/**
 * Function: updateBaseUrl
 * 
 * Private helper function to update the base URL.
 */
mxUrlConverter.prototype.updateBaseUrl = function()
{
	this.baseDomain = location.protocol + '//' + location.host;
	this.baseUrl = this.baseDomain + location.pathname;
	var tmp = this.baseUrl.lastIndexOf('/');
	
	// Strips filename etc
	if (tmp > 0)
	{
		this.baseUrl = this.baseUrl.substring(0, tmp + 1);
	}
};

/**
 * Function: isEnabled
 * 
 * Returns <enabled>.
 */
mxUrlConverter.prototype.isEnabled = function()
{
	return this.enabled;
};

/**
 * Function: setEnabled
 * 
 * Sets <enabled>.
 */
mxUrlConverter.prototype.setEnabled = function(value)
{
	this.enabled = value;
};

/**
 * Function: getBaseUrl
 * 
 * Returns <baseUrl>.
 */
mxUrlConverter.prototype.getBaseUrl = function()
{
	return this.baseUrl;
};

/**
 * Function: setBaseUrl
 * 
 * Sets <baseUrl>.
 */
mxUrlConverter.prototype.setBaseUrl = function(value)
{
	this.baseUrl = value;
};

/**
 * Function: getBaseDomain
 * 
 * Returns <baseDomain>.
 */
mxUrlConverter.prototype.getBaseDomain = function()
{
	return this.baseDomain;
};

/**
 * Function: setBaseDomain
 * 
 * Sets <baseDomain>.
 */
mxUrlConverter.prototype.setBaseDomain = function(value)
{
	this.baseDomain = value;
};

/**
 * Function: isRelativeUrl
 * 
 * Returns true if the given URL is relative.
 */
mxUrlConverter.prototype.isRelativeUrl = function(url)
{
	return typeof url === 'string' && url.substring(0, 10) != 'data:image' &&
		!(/^(\/\/|[a-zA-Z][a-zA-Z\d+\-.]*:)/).test(url);
};

/**
 * Function: convert
 * 
 * Converts the given URL to an absolute URL with protol and domain.
 * Relative URLs are first converted to absolute URLs.
 */
mxUrlConverter.prototype.convert = function(url)
{
	if (this.isEnabled() && this.isRelativeUrl(url))
	{
		if (this.getBaseUrl() == null)
		{
			this.updateBaseUrl();
		}
		
		if (url.charAt(0) == '/')
		{
			url = this.getBaseDomain() + url;
		}
		else
		{
			url = this.getBaseUrl() + url;
		}
	}
	
	return url;
};

;
// ---- mxgraph/src/util/mxAbstractCanvas2D.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxAbstractCanvas2D
 *
 * Base class for all canvases. A description of the public API is available in <mxXmlCanvas2D>.
 * All color values of <mxConstants.NONE> will be converted to null in the state.
 * 
 * Constructor: mxAbstractCanvas2D
 *
 * Constructs a new abstract canvas.
 */
function mxAbstractCanvas2D()
{
	/**
	 * Variable: converter
	 * 
	 * Holds the <mxUrlConverter> to convert image URLs.
	 */
	this.converter = this.createUrlConverter();
	
	this.reset();
};

/**
 * Variable: state
 * 
 * Holds the current state.
 */
mxAbstractCanvas2D.prototype.state = null;

/**
 * Variable: states
 * 
 * Stack of states.
 */
mxAbstractCanvas2D.prototype.states = null;

/**
 * Variable: path
 * 
 * Holds the current path as an array.
 */
mxAbstractCanvas2D.prototype.path = null;

/**
 * Variable: rotateHtml
 * 
 * Switch for rotation of HTML. Default is false.
 */
mxAbstractCanvas2D.prototype.rotateHtml = true;

/**
 * Variable: lastX
 * 
 * Holds the last x coordinate.
 */
mxAbstractCanvas2D.prototype.lastX = 0;

/**
 * Variable: lastY
 * 
 * Holds the last y coordinate.
 */
mxAbstractCanvas2D.prototype.lastY = 0;

/**
 * Variable: moveOp
 * 
 * Contains the string used for moving in paths. Default is 'M'.
 */
mxAbstractCanvas2D.prototype.moveOp = 'M';

/**
 * Variable: lineOp
 * 
 * Contains the string used for moving in paths. Default is 'L'.
 */
mxAbstractCanvas2D.prototype.lineOp = 'L';

/**
 * Variable: quadOp
 * 
 * Contains the string used for quadratic paths. Default is 'Q'.
 */
mxAbstractCanvas2D.prototype.quadOp = 'Q';

/**
 * Variable: curveOp
 * 
 * Contains the string used for bezier curves. Default is 'C'.
 */
mxAbstractCanvas2D.prototype.curveOp = 'C';

/**
 * Variable: closeOp
 * 
 * Holds the operator for closing curves. Default is 'Z'.
 */
mxAbstractCanvas2D.prototype.closeOp = 'Z';

/**
 * Variable: pointerEvents
 * 
 * Boolean value that specifies if events should be handled. Default is false.
 */
mxAbstractCanvas2D.prototype.pointerEvents = false;

/**
 * Function: createUrlConverter
 * 
 * Create a new <mxUrlConverter> and returns it.
 */
mxAbstractCanvas2D.prototype.createUrlConverter = function()
{
	return new mxUrlConverter();
};

/**
 * Function: reset
 * 
 * Resets the state of this canvas.
 */
mxAbstractCanvas2D.prototype.reset = function()
{
	this.state = this.createState();
	this.states = [];
};

/**
 * Function: createState
 * 
 * Creates the state of the this canvas.
 */
mxAbstractCanvas2D.prototype.createState = function()
{
	return {
		dx: 0,
		dy: 0,
		scale: 1,
		alpha: 1,
		fillAlpha: 1,
		strokeAlpha: 1,
		fillColor: null,
		gradientFillAlpha: 1,
		gradientColor: null,
		gradientAlpha: 1,
		gradientDirection: null,
		strokeColor: null,
		strokeWidth: 1,
		dashed: false,
		dashPattern: '3 3',
		fixDash: false,
		lineCap: 'flat',
		lineJoin: 'miter',
		miterLimit: 10,
		fontColor: '#000000',
		fontBackgroundColor: null,
		fontBorderColor: null,
		fontBorderWidth: 1,
		labelPadding: null,
		fontSize: mxConstants.DEFAULT_FONTSIZE,
		fontFamily: mxConstants.DEFAULT_FONTFAMILY,
		fontStyle: 0,
		shadow: false,
		shadowStyle: null,
		shadowColor: mxConstants.SHADOWCOLOR,
		shadowAlpha: mxConstants.SHADOW_OPACITY,
		shadowDx: mxConstants.SHADOW_OFFSET_X,
		shadowDy: mxConstants.SHADOW_OFFSET_Y,
		rotation: 0,
		rotationCx: 0,
		rotationCy: 0
	};
};

/**
 * Function: format
 * 
 * Rounds all numbers to integers.
 */
mxAbstractCanvas2D.prototype.format = function(value)
{
	return Math.round(parseFloat(value));
};

/**
 * Function: addOp
 * 
 * Adds the given operation to the path.
 */
mxAbstractCanvas2D.prototype.addOp = function()
{
	if (this.path != null)
	{
		this.path.push(arguments[0]);
		
		if (arguments.length > 2)
		{
			var s = this.state;

			for (var i = 2; i < arguments.length; i += 2)
			{
				this.lastX = arguments[i - 1];
				this.lastY = arguments[i];
				
				this.path.push(this.format((this.lastX + s.dx) * s.scale));
				this.path.push(this.format((this.lastY + s.dy) * s.scale));
			}
		}
	}
};

/**
 * Function: rotatePoint
 * 
 * Rotates the given point and returns the result as an <mxPoint>.
 */
mxAbstractCanvas2D.prototype.rotatePoint = function(x, y, theta, cx, cy)
{
	var rad = theta * (Math.PI / 180);
	
	return mxUtils.getRotatedPoint(new mxPoint(x, y), Math.cos(rad),
		Math.sin(rad), new mxPoint(cx, cy));
};

/**
 * Function: save
 * 
 * Saves the current state.
 */
mxAbstractCanvas2D.prototype.save = function()
{
	this.states.push(this.state);
	this.state = mxUtils.clone(this.state);
};

/**
 * Function: restore
 * 
 * Restores the current state.
 */
mxAbstractCanvas2D.prototype.restore = function()
{
	if (this.states.length > 0)
	{
		this.state = this.states.pop();
	}
};

/**
 * Function: setTitle
 * 
 * Sets the current title text. Hook for subclassers.
 */
mxAbstractCanvas2D.prototype.setTitle = function(title)
{
	// nop
};

/**
 * Function: setLink
 * 
 * Sets the current link. Hook for subclassers.
 */
mxAbstractCanvas2D.prototype.setLink = function(link, target)
{
	// nop
};

/**
 * Function: scale
 * 
 * Scales the current state.
 */
mxAbstractCanvas2D.prototype.scale = function(value)
{
	this.state.scale *= value;
	this.state.strokeWidth *= value;
};

/**
 * Function: translate
 * 
 * Translates the current state.
 */
mxAbstractCanvas2D.prototype.translate = function(dx, dy)
{
	this.state.dx += dx;
	this.state.dy += dy;
};

/**
 * Function: rotate
 * 
 * Rotates the current state.
 */
mxAbstractCanvas2D.prototype.rotate = function(theta, flipH, flipV, cx, cy)
{
	// nop
};

/**
 * Function: setAlpha
 * 
 * Sets the current alpha.
 */
mxAbstractCanvas2D.prototype.setAlpha = function(value)
{
	this.state.alpha = value;
};

/**
 * Function: setFillAlpha
 * 
 * Sets the current solid fill alpha.
 */
mxAbstractCanvas2D.prototype.setFillAlpha = function(value)
{
	this.state.fillAlpha = value;
};

/**
 * Function: setStrokeAlpha
 * 
 * Sets the current stroke alpha.
 */
mxAbstractCanvas2D.prototype.setStrokeAlpha = function(value)
{
	this.state.strokeAlpha = value;
};

/**
 * Function: setFillColor
 * 
 * Sets the current fill color. Colors that reference
 * resources are ignored (see <mxUtils.hasResourceReference>).
 */
mxAbstractCanvas2D.prototype.setFillColor = function(value)
{
	if (value == mxConstants.NONE || mxUtils.hasResourceReference(value))
	{
		value = null;
	}
	
	this.state.fillColor = value;
	this.state.gradientColor = null;
};

/**
 * Function: setFillStyle
 *
 * Sets the current fill style and the optional hachure gap, fill weight
 * and hachure angle that configure pattern fill styles.
 */
 mxAbstractCanvas2D.prototype.setFillStyle = function(value, hachureGap, fillWeight, hachureAngle)
 {
	 if (value == mxConstants.NONE)
	 {
		 value = null;
	 }

	 this.state.fillStyle = value;
	 this.state.hachureGap = hachureGap;
	 this.state.fillWeight = fillWeight;
	 this.state.hachureAngle = hachureAngle;
 };
 
/**
 * Function: setGradient
 * 
 * Sets the current gradient. Colors that reference resources are
 * ignored (see <mxUtils.hasResourceReference>).
 */
mxAbstractCanvas2D.prototype.setGradient = function(color1, color2, x, y, w, h, direction, alpha1, alpha2)
{
	var s = this.state;
	s.fillColor = (mxUtils.hasResourceReference(color1)) ? null : color1;
	s.gradientFillAlpha = (alpha1 != null) ? alpha1 : 1;
	s.gradientColor = (mxUtils.hasResourceReference(color2)) ? null : color2;
	s.gradientAlpha = (alpha2 != null) ? alpha2 : 1;
	s.gradientDirection = direction;
};

/**
 * Function: setStrokeColor
 * 
 * Sets the current stroke color. Colors that reference
 * resources are ignored (see <mxUtils.hasResourceReference>).
 */
mxAbstractCanvas2D.prototype.setStrokeColor = function(value)
{
	if (value == mxConstants.NONE || mxUtils.hasResourceReference(value))
	{
		value = null;
	}
	
	this.state.strokeColor = value;
};

/**
 * Function: setStrokeWidth
 * 
 * Sets the current stroke width.
 */
mxAbstractCanvas2D.prototype.setStrokeWidth = function(value)
{
	this.state.strokeWidth = value;
};

/**
 * Function: setDashed
 * 
 * Enables or disables dashed lines.
 */
mxAbstractCanvas2D.prototype.setDashed = function(value, fixDash)
{
	this.state.dashed = value;
	this.state.fixDash = fixDash;
};

/**
 * Function: setDashPattern
 * 
 * Sets the current dash pattern.
 */
mxAbstractCanvas2D.prototype.setDashPattern = function(value)
{
	this.state.dashPattern = value;
};

/**
 * Function: setLineCap
 * 
 * Sets the current line cap. Possible values are flat, round and square.
 * Default is flat.
 */
mxAbstractCanvas2D.prototype.setLineCap = function(value)
{
	this.state.lineCap = value;
};

/**
 * Function: setLineJoin
 * 
 * Sets the current line join. Possible values are arcs, bevel, miter,
 * miter-clip and round. Default is miter.
 */
mxAbstractCanvas2D.prototype.setLineJoin = function(value)
{
	this.state.lineJoin = value;
};

/**
 * Function: setMiterLimit
 * 
 * Sets the current miter limit.
 */
mxAbstractCanvas2D.prototype.setMiterLimit = function(value)
{
	this.state.miterLimit = value;
};

/**
 * Function: setFontColor
 * 
 * Sets the current font color. Colors that reference
 * resources are ignored (see <mxUtils.hasResourceReference>).
 */
mxAbstractCanvas2D.prototype.setFontColor = function(value)
{
	if (value == mxConstants.NONE || mxUtils.hasResourceReference(value))
	{
		value = null;
	}
	
	this.state.fontColor = value;
};

/**
 * Function: setFontBackgroundColor
 * 
 * Sets the current font background color. Colors that reference
 * resources are ignored (see <mxUtils.hasResourceReference>).
 */
mxAbstractCanvas2D.prototype.setFontBackgroundColor = function(value)
{
	if (value == mxConstants.NONE || mxUtils.hasResourceReference(value))
	{
		value = null;
	}
	
	this.state.fontBackgroundColor = value;
};

/**
 * Function: setLabelPadding
 *
 * Sets the current label padding, a CSS-style spacing shorthand of 1-4
 * space-separated numbers for the padding between the label text and
 * its background box (see <mxUtils.parseCssSpacing>).
 */
mxAbstractCanvas2D.prototype.setLabelPadding = function(value)
{
	this.state.labelPadding = mxUtils.parseCssSpacing(value);
};

/**
 * Function: setFontBorderColor
 *
 * Sets the current font border color. Colors that reference
 * resources are ignored (see <mxUtils.hasResourceReference>).
 */
mxAbstractCanvas2D.prototype.setFontBorderColor = function(value)
{
	if (value == mxConstants.NONE || mxUtils.hasResourceReference(value))
	{
		value = null;
	}
	
	this.state.fontBorderColor = value;
};

/**
 * Function: setFontBorderWidth
 *
 * Sets the width of the font border in pixels. Values that are not finite
 * numbers of at least 0 are ignored. Default is 1.
 */
mxAbstractCanvas2D.prototype.setFontBorderWidth = function(value)
{
	value = parseFloat(value);
	this.state.fontBorderWidth = (isFinite(value) && value >= 0) ? value : 1;
};

/**
 * Function: setFontSize
 * 
 * Sets the current font size.
 */
mxAbstractCanvas2D.prototype.setFontSize = function(value)
{
	this.state.fontSize = parseFloat(value);
};

/**
 * Function: setFontFamily
 * 
 * Sets the current font family.
 */
mxAbstractCanvas2D.prototype.setFontFamily = function(value)
{
	this.state.fontFamily = value;
};

/**
 * Function: setFontStyle
 * 
 * Sets the current font style.
 */
mxAbstractCanvas2D.prototype.setFontStyle = function(value)
{
	if (value == null)
	{
		value = 0;
	}
	
	this.state.fontStyle = value;
};

/**
 * Function: setShadow
 * 
 * Enables or disables and configures the current shadow.
 */
mxAbstractCanvas2D.prototype.setShadow = function(enabled, style)
{
	this.state.shadow = enabled;
	this.state.shadowStyle = style;
};

/**
 * Function: setShadowColor
 * 
 * Enables or disables and configures the current shadow.
 */
mxAbstractCanvas2D.prototype.setShadowColor = function(value)
{
	if (value == mxConstants.NONE)
	{
		value = null;
	}
	
	this.state.shadowColor = value;
};

/**
 * Function: setShadowAlpha
 * 
 * Enables or disables and configures the current shadow.
 */
mxAbstractCanvas2D.prototype.setShadowAlpha = function(value)
{
	this.state.shadowAlpha = value;
};

/**
 * Function: setShadowOffset
 * 
 * Enables or disables and configures the current shadow.
 */
mxAbstractCanvas2D.prototype.setShadowOffset = function(dx, dy)
{
	this.state.shadowDx = dx;
	this.state.shadowDy = dy;
};

/**
 * Function: begin
 * 
 * Starts a new path.
 */
mxAbstractCanvas2D.prototype.begin = function()
{
	this.lastX = 0;
	this.lastY = 0;
	this.path = [];
};

/**
 * Function: moveTo
 * 
 *  Moves the current path the given coordinates.
 */
mxAbstractCanvas2D.prototype.moveTo = function(x, y)
{
	this.addOp(this.moveOp, x, y);
};

/**
 * Function: lineTo
 * 
 * Draws a line to the given coordinates. Uses moveTo with the op argument.
 */
mxAbstractCanvas2D.prototype.lineTo = function(x, y)
{
	this.addOp(this.lineOp, x, y);
};

/**
 * Function: quadTo
 * 
 * Adds a quadratic curve to the current path.
 */
mxAbstractCanvas2D.prototype.quadTo = function(x1, y1, x2, y2)
{
	this.addOp(this.quadOp, x1, y1, x2, y2);
};

/**
 * Function: curveTo
 * 
 * Adds a bezier curve to the current path.
 */
mxAbstractCanvas2D.prototype.curveTo = function(x1, y1, x2, y2, x3, y3)
{
	this.addOp(this.curveOp, x1, y1, x2, y2, x3, y3);
};

/**
 * Function: arcTo
 * 
 * Adds the given arc to the current path. This is a synthetic operation that
 * is broken down into curves.
 */
mxAbstractCanvas2D.prototype.arcTo = function(rx, ry, angle, largeArcFlag, sweepFlag, x, y)
{
	var curves = mxUtils.arcToCurves(this.lastX, this.lastY, rx, ry, angle, largeArcFlag, sweepFlag, x, y);
	
	if (curves != null)
	{
		for (var i = 0; i < curves.length; i += 6) 
		{
			this.curveTo(curves[i], curves[i + 1], curves[i + 2],
				curves[i + 3], curves[i + 4], curves[i + 5]);
		}
	}
};

/**
 * Function: close
 * 
 * Closes the current path.
 */
mxAbstractCanvas2D.prototype.close = function(x1, y1, x2, y2, x3, y3)
{
	this.addOp(this.closeOp);
};

/**
 * Function: end
 * 
 * Empty implementation for backwards compatibility. This will be removed.
 */
mxAbstractCanvas2D.prototype.end = function() { };

;
// ---- mxgraph/src/shape/mxShape.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxShape
 *
 * Base class for all shapes. A shape in mxGraph is a
 * separate implementation for SVG and HTML. Which
 * implementation to use is controlled by the <dialect>
 * property which is assigned from within the <mxCellRenderer>
 * when the shape is created. The dialect must be assigned
 * for a shape, and it does normally depend on the browser and
 * the confiuration of the graph (see <mxGraph> rendering hint).
 *
 * For each supported shape in SVG, a corresponding
 * shape exists in mxGraph, namely for text, image, rectangle,
 * rhombus, ellipse and polyline. The other shapes are a
 * combination of these shapes (eg. label and swimlane)
 * or they consist of one or more (filled) path objects
 * (eg. actor and cylinder). The HTML implementation is
 * optional but may be required for a HTML-only view of
 * the graph.
 *
 * Custom Shapes:
 *
 * To extend from this class, the basic code looks as follows.
 * In the special case where the custom shape consists only of
 * one filled region or one filled region and an additional stroke
 * the <mxActor> and <mxCylinder> should be subclassed,
 * respectively.
 *
 * (code)
 * function CustomShape() { }
 * 
 * CustomShape.prototype = new mxShape();
 * CustomShape.prototype.constructor = CustomShape; 
 * (end)
 *
 * To register a custom shape in an existing graph instance,
 * one must register the shape under a new name in the graph's
 * cell renderer as follows:
 *
 * (code)
 * mxCellRenderer.registerShape('customShape', CustomShape);
 * (end)
 *
 * The second argument is the name of the constructor.
 *
 * In order to use the shape you can refer to the given name above
 * in a stylesheet. For example, to change the shape for the default
 * vertex style, the following code is used:
 *
 * (code)
 * var style = graph.getStylesheet().getDefaultVertexStyle();
 * style[mxConstants.STYLE_SHAPE] = 'customShape';
 * (end)
 * 
 * Constructor: mxShape
 *
 * Constructs a new shape.
 */
function mxShape(stencil)
{
	this.stencil = stencil;
	this.initStyles();
};

/**
 * Variable: forceFilledPointerEvents
 *
 * Specifies if pointerEvents should be forced for filled shapes. Default is
 * false.
 */
mxShape.forceFilledPointerEvents = true;

/**
 * Variable: dialect
 *
 * Holds the dialect in which the shape is to be painted.
 * This can be one of the DIALECT constants in <mxConstants>.
 */
mxShape.prototype.dialect = null;

/**
 * Variable: scale
 *
 * Holds the scale in which the shape is being painted.
 */
mxShape.prototype.scale = 1;

/**
 * Variable: antiAlias
 * 
 * Rendering hint for configuring the canvas.
 */
mxShape.prototype.antiAlias = true;

/**
 * Variable: minSvgStrokeWidth
 * 
 * Minimum stroke width for SVG output.
 */
mxShape.prototype.minSvgStrokeWidth = 1;

/**
 * Variable: bounds
 *
 * Holds the <mxRectangle> that specifies the bounds of this shape.
 */
mxShape.prototype.bounds = null;

/**
 * Variable: points
 *
 * Holds the array of <mxPoints> that specify the points of this shape.
 */
mxShape.prototype.points = null;

/**
 * Variable: node
 *
 * Holds the outermost DOM node that represents this shape.
 */
mxShape.prototype.node = null;
 
/**
 * Variable: state
 * 
 * Optional reference to the corresponding <mxCellState>.
 */
mxShape.prototype.state = null;

/**
 * Variable: style
 *
 * Optional reference to the style of the corresponding <mxCellState>.
 */
mxShape.prototype.style = null;

/**
 * Variable: boundingBox
 *
 * Contains the bounding box of the shape, that is, the smallest rectangle
 * that includes all pixels of the shape.
 */
mxShape.prototype.boundingBox = null;

/**
 * Variable: invalidBoundingBox
 *
 * Specifies if the <boundingBox> must be updated in
 * <mxGraphView.updateBoundingBox>. This is set to true in <redraw>.
 * Default is true.
 */
mxShape.prototype.invalidBoundingBox = true;

/**
 * Variable: stencil
 *
 * Holds the <mxStencil> that defines the shape.
 */
mxShape.prototype.stencil = null;

/**
 * Variable: svgStrokeTolerance
 *
 * Event-tolerance for SVG strokes (in px). Default is 8. This is only passed
 * to the canvas in <createSvgCanvas> if <pointerEvents> is true.
 */
mxShape.prototype.svgStrokeTolerance = 8;

/**
 * Variable: pointerEvents
 * 
 * Specifies if pointer events should be handled. Default is true.
 */
mxShape.prototype.pointerEvents = true;

/**
 * Variable: svgPointerEvents
 * 
 * Specifies if pointer events should be handled. Default is true.
 */
mxShape.prototype.svgPointerEvents = 'all';

/**
 * Variable: shapePointerEvents
 * 
 * Specifies if pointer events outside of shape should be handled. Default
 * is false.
 */
mxShape.prototype.shapePointerEvents = false;

/**
 * Variable: stencilPointerEvents
 * 
 * Specifies if pointer events outside of stencils should be handled. Default
 * is false. Set this to true for backwards compatibility with the 1.x branch.
 */
mxShape.prototype.stencilPointerEvents = false;

/**
 * Variable: outline
 * 
 * Specifies if the shape should be drawn as an outline. This disables all
 * fill colors and can be used to disable other drawing states that should
 * not be painted for outlines. Default is false. This should be set before
 * calling <apply>.
 */
mxShape.prototype.outline = false;

/**
 * Variable: visible
 * 
 * Specifies if the shape is visible. Default is true.
 */
mxShape.prototype.visible = true;

/**
 * Variable: useSvgBoundingBox
 * 
 * Allows to use the SVG bounding box in SVG. Default is false for performance
 * reasons.
 */
mxShape.prototype.useSvgBoundingBox = false;

/**
 * Variable: inModelUnits
 *
 * Internal switch that is true while the bounds, points and scale of this
 * shape are in model units for painting. See <beginModelUnits>.
 */
mxShape.prototype.inModelUnits = false;

/**
 * Function: init
 *
 * Initializes the shape by creaing the DOM node using <create>
 * and adding it into the given container.
 *
 * Parameters:
 *
 * container - DOM node that will contain the shape.
 */
mxShape.prototype.init = function(container)
{
	if (this.node == null)
	{
		this.node = this.create(container);
		
		if (container != null)
		{
			container.appendChild(this.node);
		}
	}
};

/**
 * Function: initStyles
 *
 * Sets the styles to their default values.
 */
mxShape.prototype.initStyles = function(container)
{
	this.strokewidth = 1;
	this.rotation = 0;
	this.opacity = 100;
	this.fillOpacity = 100;
	this.strokeOpacity = 100;
	this.flipH = false;
	this.flipV = false;
};

/**
 * Function: isHtmlAllowed
 * 
 * Returns true if HTML is allowed for this shape. This implementation always
 * returns false.
 */
mxShape.prototype.isHtmlAllowed = function()
{
	return false;
};

/**
 * Function: getSvgScreenOffset
 *
 * Returns 0, or 0.5 if <strokewidth> % 2 == 1 for the given scale.
 *
 * Parameters:
 *
 * scale - Optional scale. Default is <scale>.
 */
mxShape.prototype.getSvgScreenOffset = function(scale)
{
	scale = (scale != null) ? scale : this.scale;
	var sw = this.stencil && this.stencil.strokewidth != 'inherit' ? Number(this.stencil.strokewidth) : this.strokewidth;

	return (mxUtils.mod(Math.max(1, Math.round(sw * scale)), 2) == 1) ? 0.5 : 0;
};

/**
 * Variable: svgScreenOffsetTolerance
 *
 * Tolerance in screen pixels for keeping the offset of a shape that is
 * painted in model units after a change of the scale. Strokes are only
 * aligned to pixels at integer scales, where the offset is always updated.
 * Default is 0.25.
 */
mxShape.prototype.svgScreenOffsetTolerance = 0.25;

/**
 * Function: updateSvgScreenOffset
 *
 * Applies <getSvgScreenOffset> to the node. If the shape is painted in model
 * units then the offset is computed for the scale of the view and converted
 * to model units, so that it stays the same in screen pixels for any zoom.
 * The current offset is kept at non-integer scales if it is within
 * <svgScreenOffsetTolerance>.
 */
mxShape.prototype.updateSvgScreenOffset = function()
{
	var s = (this.isModelCoordinates()) ? this.state.view.scale : null;
	var off = (s != null) ? this.getSvgScreenOffset(s) / s : this.getSvgScreenOffset();

	if (s != null && s != Math.round(s) && this.svgScreenOffset != null &&
		Math.abs(this.svgScreenOffset - off) * s <= this.svgScreenOffsetTolerance)
	{
		off = this.svgScreenOffset;
	}

	if (this.svgScreenOffset != off)
	{
		this.svgScreenOffset = off;

		if (off != 0)
		{
			this.node.setAttribute('transform', 'translate(' + off + ',' + off + ')');
		}
		else
		{
			this.node.removeAttribute('transform');
		}
	}
};

/**
 * Function: create
 *
 * Creates and returns the DOM node(s) for the shape in
 * the given container. This implementation invokes
 * <createSvg> or <createHtml> depending container
 * type.
 *
 * Parameters:
 *
 * container - DOM node that will contain the shape.
 */
mxShape.prototype.create = function(container)
{
	var node = null;
	
	if (container != null && container.ownerSVGElement != null)
	{
		node = this.createSvg(container);
	}
	else
	{
		node = this.createHtml(container);
	}
	
	return node;
};

/**
 * Function: createSvg
 *
 * Creates and returns the SVG node(s) to represent this shape.
 */
mxShape.prototype.createSvg = function()
{
	return document.createElementNS(mxConstants.NS_SVG, 'g');
};

/**
 * Function: createHtml
 *
 * Creates and returns the HTML DOM node(s) to represent
 * this shape.
 */
mxShape.prototype.createHtml = function()
{
	var node = document.createElement('div');
	node.style.position = 'absolute';
	
	return node;
};

/**
 * Function: reconfigure
 *
 * Reconfigures this shape. This will update the colors etc in
 * addition to the bounds or points.
 */
mxShape.prototype.reconfigure = function()
{
	this.redraw();
};

/**
 * Function: isModelCoordinates
 *
 * Returns true if this shape is painted in model units, that is, if its
 * node is in the draw pane of a view with <mxGraphView.modelCoordinates>.
 */
mxShape.prototype.isModelCoordinates = function()
{
	var view = (this.state != null) ? this.state.view : null;

	return view != null && view.modelCoordinates && this.node != null &&
		mxUtils.isAncestorNode(view.getDrawPane(), this.node);
};

/**
 * Function: getScreenRectangle
 *
 * Returns the given rectangle in the coordinates of the node of this shape
 * in screen coordinates. See <isModelCoordinates>.
 */
mxShape.prototype.getScreenRectangle = function(rect)
{
	if (this.isModelCoordinates())
	{
		var s = this.state.view.scale;
		var tr = this.state.view.translate;
		rect = new mxRectangle((rect.x + tr.x) * s, (rect.y + tr.y) * s,
			rect.width * s, rect.height * s);
	}

	return rect;
};

/**
 * Function: beginModelUnits
 *
 * Converts the bounds, points, scale and viewTranslate of this shape to
 * model units for painting if <isModelCoordinates> returns true and returns
 * the previous values for <endModelUnits>. Returns null otherwise.
 */
mxShape.prototype.beginModelUnits = function()
{
	var result = null;

	if (!this.inModelUnits && this.isModelCoordinates())
	{
		var s = this.scale;
		var tr = (this.viewTranslate != null) ? this.viewTranslate :
			this.state.view.translate;
		result = {bounds: this.bounds, points: this.points, scale: s,
			viewTranslate: this.viewTranslate};

		if (this.bounds != null)
		{
			this.bounds = new mxRectangle(mxUtils.unscale(this.bounds.x, s, tr.x),
				mxUtils.unscale(this.bounds.y, s, tr.y),
				mxUtils.unscale(this.bounds.width, s),
				mxUtils.unscale(this.bounds.height, s));
		}

		if (this.points != null)
		{
			this.points = [];

			for (var i = 0; i < result.points.length; i++)
			{
				var pt = result.points[i];
				this.points.push((pt != null) ? new mxPoint(mxUtils.unscale(pt.x, s, tr.x),
					mxUtils.unscale(pt.y, s, tr.y)) : null);
			}
		}

		this.scale = 1;
		this.viewTranslate = new mxPoint();
		this.inModelUnits = true;
	}

	return result;
};

/**
 * Function: endModelUnits
 *
 * Restores the values returned by <beginModelUnits>.
 */
mxShape.prototype.endModelUnits = function(screen)
{
	if (screen != null)
	{
		this.bounds = screen.bounds;
		this.points = screen.points;
		this.scale = screen.scale;
		this.viewTranslate = screen.viewTranslate;
		this.inModelUnits = false;
		this.updateBoundsFromPoints();
	}
};

/**
 * Function: invalidateBoundingBox
 *
 * Marks the <boundingBox> as invalid (see <invalidBoundingBox>) and reports
 * the change to the view of the state of this shape, which adds the new
 * bounding box to the graph bounds (see <mxGraphView.invalidateBoundingBox>).
 * This is called in <redraw>.
 */
mxShape.prototype.invalidateBoundingBox = function()
{
	this.invalidBoundingBox = true;

	if (this.state != null && this.state.view != null &&
		this.state.view.invalidateBoundingBox != null)
	{
		this.state.view.invalidateBoundingBox(this.state);
	}
};

/**
 * Function: redraw
 *
 * Creates and returns the SVG node(s) to represent this shape. The shape
 * is painted in model units if <isModelCoordinates> returns true.
 */
mxShape.prototype.redraw = function()
{
	this.invalidateBoundingBox();

	var screen = this.beginModelUnits();

	try
	{
		this.redrawNode();
	}
	finally
	{
		this.endModelUnits(screen);
	}
};

/**
 * Function: redrawNode
 *
 * Updates the SVG node(s) to represent this shape for the current bounds,
 * points and scale.
 */
mxShape.prototype.redrawNode = function()
{
	this.updateBoundsFromPoints();
	
	if (this.visible && this.checkBounds())
	{
		this.node.style.visibility = 'visible';
		this.clear();
		
		if (this.node.nodeName == 'DIV')
		{
			this.redrawHtmlShape();
		}
		else
		{	
			this.redrawShape();
		}
	}
	else
	{
		this.node.style.visibility = 'hidden';
		this.boundingBox = null;
	}
};

/**
 * Function: clear
 * 
 * Removes all child nodes and resets all CSS.
 */
mxShape.prototype.clear = function()
{
	if (this.node.ownerSVGElement != null)
	{
		while (this.node.lastChild != null)
		{
			this.node.removeChild(this.node.lastChild);
		}
	}
	else
	{
		this.node.style.cssText = 'position:absolute;' + ((this.cursor != null) ?
			('cursor:' + this.cursor + ';') : '');
		this.node.innerText = '';
	}
};

/**
 * Function: updateBoundsFromPoints
 * 
 * Updates the bounds based on the points.
 */
mxShape.prototype.updateBoundsFromPoints = function()
{
	var pts = this.points;
	
	if (pts != null && pts.length > 0 && pts[0] != null)
	{
		this.bounds = new mxRectangle(Number(pts[0].x), Number(pts[0].y), this.scale, this.scale);
		
		for (var i = 1; i < this.points.length; i++)
		{
			if (pts[i] != null)
			{
				this.bounds.add(new mxRectangle(Number(pts[i].x), Number(pts[i].y), this.scale, this.scale));
			}
		}
	}
};

/**
 * Function: styleChanged
 * 
 * Called when the style of the cell is in changed by the user.
 */
mxShape.prototype.styleChanged = function(key, value, state)
{
	// Hook for subclassers
};

/**
 * Function: getLabelBounds
 * 
 * Returns the <mxRectangle> for the label bounds of this shape, based on the
 * given scaled and translated bounds of the shape. This method should not
 * change the rectangle in-place. This implementation returns the given rect.
 */
mxShape.prototype.getLabelBounds = function(rect)
{
	var d = mxUtils.getValue(this.style, mxConstants.STYLE_DIRECTION, mxConstants.DIRECTION_EAST);
	var bounds = rect;
	
	// Normalizes argument for getLabelMargins hook
	if (d != mxConstants.DIRECTION_SOUTH && d != mxConstants.DIRECTION_NORTH &&
		this.state != null && this.state.text != null &&
		this.state.text.isPaintBoundsInverted())
	{
		bounds = bounds.clone();
		var tmp = bounds.width;
		bounds.width = bounds.height;
		bounds.height = tmp;
	}
		
	var m = this.getLabelMargins(bounds);
	
	if (m != null)
	{
		var flipH = mxUtils.getValue(this.style, mxConstants.STYLE_FLIPH, false) == '1';
		var flipV = mxUtils.getValue(this.style, mxConstants.STYLE_FLIPV, false) == '1';
		
		// Handles special case for vertical labels
		if (this.state != null && this.state.text != null &&
			this.state.text.isPaintBoundsInverted())
		{
			var tmp = m.x;
			m.x = m.height;
			m.height = m.width;
			m.width = m.y;
			m.y = tmp;

			tmp = flipH;
			flipH = flipV;
			flipV = tmp;
		}
		
		return mxUtils.getDirectedBounds(rect, m, this.style, flipH, flipV);
	}
	
	return rect;
};

/**
 * Function: getLabelMargins
 * 
 * Returns the scaled top, left, bottom and right margin to be used for
 * computing the label bounds as an <mxRectangle>, where the bottom and right
 * margin are defined in the width and height of the rectangle, respectively.
 */
mxShape.prototype.getLabelMargins= function(rect)
{
	return null;
};

/**
 * Function: checkBounds
 * 
 * Returns true if the bounds are not null and all of its variables are numeric.
 */
mxShape.prototype.checkBounds = function()
{
	return (!isNaN(this.scale) && isFinite(this.scale) && this.scale > 0 &&
		this.bounds != null && !isNaN(this.bounds.x) && !isNaN(this.bounds.y) &&
		!isNaN(this.bounds.width) && !isNaN(this.bounds.height) &&
		this.bounds.width > 0 && this.bounds.height > 0);
};

/**
 * Function: getShadowStyle
 * 
 * Removes all child nodes and resets all CSS.
 */
mxShape.prototype.getShadowStyle = function()
{
	var s = {
		dx: mxConstants.SHADOW_OFFSET_X,
		dy: mxConstants.SHADOW_OFFSET_Y,
		blur: mxConstants.SHADOW_BLUR,
		color: mxConstants.SHADOWCOLOR,
		opacity: mxConstants.SHADOW_OPACITY * 100
	};

	if (this.style != null)
	{
		s.dx = mxUtils.getValue(this.style,
			mxConstants.STYLE_SHADOW_OFFSET_X, s.dx);
		s.dy = mxUtils.getValue(this.style,
			mxConstants.STYLE_SHADOW_OFFSET_Y, s.dy);
		s.blur = mxUtils.getValue(this.style,
			mxConstants.STYLE_SHADOW_BLUR, s.blur);
		var color = mxUtils.getValue(this.style,
			mxConstants.STYLE_SHADOWCOLOR, s.color);

		// The color is used in drop-shadow(), where a closing parenthesis
		// and url() would add a filter that is loaded (see createDropShadow)
		if (!mxUtils.hasResourceReference(color))
		{
			s.color = color;
		}

		s.opacity = mxUtils.getValue(this.style,
			mxConstants.STYLE_SHADOW_OPACITY, s.opacity);
	}
	
	return s;
};

/**
 * Function: createDropShadow
 * 
 * Removes all child nodes and resets all CSS.
 */
mxShape.prototype.createDropShadow = function(style, scale)
{
	var color = style.color;
	var alpha = style.opacity / 100;
	var cssColor = mxUtils.getLightDarkColor(color, alpha);

	return 'drop-shadow(' + Math.round(style.dx * scale * 100) / 100 + 'px ' +
		Math.round(style.dy * scale * 100) / 100 + 'px ' +
		Math.round(style.blur * scale * 100) / 100 + 'px ' +
		cssColor.cssText + ')';
};

/**
 * Function: updateSvgFilters
 * 
 * Removes all child nodes and resets all CSS.
 */
mxShape.prototype.updateSvgFilters = function(scale)
{
	this.node.style.filter = (this.isShadowEnabled()) ?
		this.createDropShadow(this.getShadowStyle(), scale) : '';
};

/**
 * Function: isShadowEnabled
 * 
 * Removes all child nodes and resets all CSS.
 */
mxShape.prototype.isShadowEnabled = function()
{
	return this.isShadow;
};

/**
 * Function: redrawShape
 *
 * Updates the SVG shape.
 */
mxShape.prototype.redrawShape = function()
{
	var canvas = this.createCanvas();
	
	if (canvas != null)
	{
		// Specifies if events should be handled
		canvas.pointerEvents = this.pointerEvents;
		this.beforePaint(canvas);
		this.paint(canvas);
		this.afterPaint(canvas);
		this.destroyCanvas(canvas);
	}
};

/**
 * Function: createCanvas
 * 
 * Creates a new canvas for drawing this shape. May return null.
 */
mxShape.prototype.createCanvas = function()
{
	var canvas = null;
	
	// LATER: Check if reusing existing DOM nodes improves performance
	if (this.node.ownerSVGElement != null)
	{
		canvas = this.createSvgCanvas();
	}
	
	if (canvas != null && this.outline)
	{
		canvas.setStrokeWidth(this.strokewidth);
		canvas.setStrokeColor(this.stroke);
		
		if (this.isDashed != null)
		{
			canvas.setDashed(this.isDashed);
		}
		
		canvas.setStrokeWidth = function() {};
		canvas.setStrokeColor = function() {};
		canvas.setFillColor = function() {};
		canvas.setGradient = function() {};
		canvas.setDashed = function() {};
		canvas.image = function() {};
		canvas.text = function() {};
	}

	return canvas;
};

/**
 * Function: createSvgCanvas
 * 
 * Creates and returns an <mxSvgCanvas2D> for rendering this shape.
 */
mxShape.prototype.createSvgCanvas = function()
{
	var canvas = new mxSvgCanvas2D(this.node, false);
	canvas.strokeTolerance = this.svgStrokeTolerance;
	canvas.nonScalingTolerance = this.inModelUnits;
	canvas.placeForeignObjects = this.inModelUnits;
	canvas.pointerEventsValue = this.svgPointerEvents;
	canvas.viewTranslate = this.viewTranslate;
	this.svgScreenOffset = null;
	this.updateSvgScreenOffset();
	canvas.minStrokeWidth = this.minSvgStrokeWidth;
	
	if (!this.antiAlias)
	{
		// Rounds all numbers in the SVG output to integers
		canvas.format = function(value)
		{
			return Math.round(parseFloat(value));
		};
	}
	
	return canvas;
};

/**
 * Function: redrawHtml
 *
 * Redraw HTML
 */
mxShape.prototype.redrawHtmlShape = function()
{
	// LATER: Refactor methods
	this.updateHtmlBounds(this.node);
	this.updateHtmlFilters(this.node);
	this.updateHtmlColors(this.node);
};

/**
 * Function: updateHtmlFilters
 *
 * Update HTML filters
 */
mxShape.prototype.updateHtmlFilters = function(node)
{
	var f = '';
	
	if (this.opacity < 100)
	{
		f += 'alpha(opacity=' + (this.opacity) + ')';
	}
	
	if (this.isShadow)
	{
		// FIXME: Cannot implement shadow transparency with filter
		f += 'progid:DXImageTransform.Microsoft.dropShadow (' +
			'OffX=\'' + Math.round(mxConstants.SHADOW_OFFSET_X * this.scale) + '\', ' +
			'OffY=\'' + Math.round(mxConstants.SHADOW_OFFSET_Y * this.scale) + '\', ' +
			'Color=\'' + mxConstants.VML_SHADOWCOLOR + '\')';
	}
	
	if (this.fill != null && this.fill != mxConstants.NONE &&
		this.gradient && this.gradient != mxConstants.NONE)
	{
		var start = this.fill;
		var end = this.gradient;
		var type = '0';
		
		var lookup = {east:0,south:1,west:2,north:3};
		var dir = (this.direction != null) ? lookup[this.direction] : 0;
		
		if (this.gradientDirection != null)
		{
			dir = mxUtils.mod(dir + lookup[this.gradientDirection] - 1, 4);
		}

		if (dir == 1)
		{
			type = '1';
			var tmp = start;
			start = end;
			end = tmp;
		}
		else if (dir == 2)
		{
			var tmp = start;
			start = end;
			end = tmp;
		}
		else if (dir == 3)
		{
			type = '1';
		}
		
		f += 'progid:DXImageTransform.Microsoft.gradient(' +
			'startColorStr=\'' + start + '\', endColorStr=\'' + end +
			'\', gradientType=\'' + type + '\')';
	}

	node.style.filter = f;
};

/**
 * Function: updateHtmlColors
 *
 * Allow optimization by replacing VML with HTML.
 */
mxShape.prototype.updateHtmlColors = function(node)
{
	var color = this.stroke;
	
	if (color != null && color != mxConstants.NONE)
	{
		node.style.borderColor = mxUtils.getLightDarkColor(color).cssText;

		if (this.isDashed)
		{
			node.style.borderStyle = 'dashed';
		}
		else if (this.strokewidth > 0)
		{
			node.style.borderStyle = 'solid';
		}

		node.style.borderWidth = Math.max(1, Math.ceil(this.strokewidth * this.scale)) + 'px';
	}
	else
	{
		node.style.borderWidth = '0px';
	}

	color = (this.outline) ? null : this.fill;
	
	if (color != null && color != mxConstants.NONE)
	{
		node.style.backgroundColor = mxUtils.getLightDarkColor(color).cssText;
		node.style.backgroundImage = 'none';
	}
	else if (this.pointerEvents)
	{
		 node.style.backgroundColor = 'transparent';
	}
	else
	{
		this.setTransparentBackgroundImage(node);
	}
};

/**
 * Function: updateHtmlBounds
 *
 * Allow optimization by replacing VML with HTML.
 */
mxShape.prototype.updateHtmlBounds = function(node)
{
	var sw = Math.ceil(this.strokewidth * this.scale);
	node.style.borderWidth = Math.max(1, sw) + 'px';
	node.style.overflow = 'hidden';
	
	node.style.left = Math.round(this.bounds.x - sw / 2) + 'px';
	node.style.top = Math.round(this.bounds.y - sw / 2) + 'px';

	if (document.compatMode == 'CSS1Compat')
	{
		sw = -sw;
	}
	
	node.style.width = Math.round(Math.max(0, this.bounds.width + sw)) + 'px';
	node.style.height = Math.round(Math.max(0, this.bounds.height + sw)) + 'px';
};

/**
 * Function: destroyCanvas
 * 
 * Destroys the given canvas which was used for drawing. This implementation
 * increments the reference counts on all shared gradients used in the canvas.
 */
mxShape.prototype.destroyCanvas = function(canvas)
{
	// Manages reference counts
	if (canvas instanceof mxSvgCanvas2D)
	{
		// Increments ref counts
		for (var key in canvas.gradients)
		{
			var gradient = canvas.gradients[key];
			
			if (gradient != null)
			{
				gradient.mxRefCount = (gradient.mxRefCount || 0) + 1;
			}
		}

		for (var key in canvas.fillPatterns)
		{
			var pattern = canvas.fillPatterns[key];
			
			if (pattern != null)
			{
				pattern.mxRefCount = (pattern.mxRefCount || 0) + 1;
			}
		}

		this.releaseSvgGradients(this.oldGradients);
		this.releaseSvgFillPatterns(this.oldFillPatterns);
		this.oldGradients = canvas.gradients;
		this.oldFillPatterns = canvas.fillPatterns;
	}
};

/**
 * Function: beforePaint
 * 
 * Invoked before paint is called.
 */
mxShape.prototype.beforePaint = function(c) { };

/**
 * Function: afterPaint
 * 
 * Invokes after paint was called.
 */
mxShape.prototype.afterPaint = function(c) { };

/**
 * Function: isOpacityGroup
 *
 * Returns true if the shape is painted into a group with its opacity on the
 * given SVG canvas (<mxConstants.STYLE_OPACITY_GROUP>) so that overlapping
 * parts of the shape do not get darker. Other canvases keep the opacity of
 * each element.
 */
mxShape.prototype.isOpacityGroup = function(c)
{
	return c instanceof mxSvgCanvas2D && this.opacity < 100 && this.style != null &&
		mxUtils.getValue(this.style, mxConstants.STYLE_OPACITY_GROUP, '0') == '1';
};

/**
 * Function: paint
 *
 * Generic rendering code.
 */
mxShape.prototype.paint = function(c)
{
	var pointerEvents = c.pointerEvents;
	var strokeDrawn = false;
	
	if (c != null && this.outline)
	{
		var stroke = c.stroke;
		
		c.stroke = function()
		{
			strokeDrawn = true;
			stroke.apply(this, arguments);
		};

		c.fillAndStroke = c.stroke;
	}

	// Scale is passed-through to canvas
	var s = this.scale;
	var x = this.bounds.x / s;
	var y = this.bounds.y / s;
	var w = this.bounds.width / s;
	var h = this.bounds.height / s;

	if (this.isPaintBoundsInverted())
	{
		var t = (w - h) / 2;
		x += t;
		y -= t;
		var tmp = w;
		w = h;
		h = tmp;
	}
	
	this.updateTransform(c, x, y, w, h);
	this.configureCanvas(c, x, y, w, h);
	this.updateSvgFilters((c != null) ? c.state.scale : s);

	// Adds background rectangle to capture events
	var bg = null;
	
	if ((this.stencil == null && this.points == null && this.shapePointerEvents) ||
		(this.stencil != null && this.stencilPointerEvents))
	{
		var bb = this.createBoundingBox();
		
		if (this.dialect == mxConstants.DIALECT_SVG)
		{
			bg = this.createTransparentSvgRectangle(bb.x, bb.y, bb.width, bb.height);
			this.node.appendChild(bg);
		}
		else
		{
			var rect = c.createRect('rect', bb.x / s, bb.y / s, bb.width / s, bb.height / s);
			rect.appendChild(c.createTransparentFill());
			rect.stroked = 'false';
			c.root.appendChild(rect);
		}
	}

	// Paints into a group with the opacity of the shape
	var root = null;

	if (this.isOpacityGroup(c))
	{
		root = c.root;
		c.root = c.createElement('g');
		c.root.setAttribute('opacity', this.opacity / 100);
		root.appendChild(c.root);
		c.setAlpha(1);
	}

	this.paintShape(c, x, y, w, h);

	if (root != null)
	{
		c.root = root;
		c.setAlpha(this.opacity / 100);
	}

	if (bg != null && c.state != null && c.state.transform != null)
	{
		bg.setAttribute('transform', c.state.transform);
	}
	
	// Draws highlight rectangle if no stroke was used
	if (c != null && this.outline && !strokeDrawn)
	{
		c.rect(x, y, w, h);
		c.stroke();
	}

	c.pointerEvents = pointerEvents;
};

/**
 * Function: paintShape
 *
 * Paints the stencil, the edge or the vertex shape into the configured
 * canvas, using the unscaled bounds from <paint>.
 */
mxShape.prototype.paintShape = function(c, x, y, w, h)
{
	if (this.stencil != null)
	{
		this.stencil.drawShape(c, this, x, y, w, h,
			(this.state != null) ?
			this.state.view.graph : null);
	}
	else
	{
		// Stencils have separate strokewidth
		c.setStrokeWidth(this.strokewidth);
		var pts = this.getWaypoints();

		if (pts != null)
		{
			// Paints edge shape
			if (pts.length > 1)
			{
				this.paintEdgeShape(c, pts);
			}
		}
		else
		{
			// Paints vertex shape and resets translates
			var dx = c.state.dx;
			var dy = c.state.dy;
			this.paintVertexShape(c, x, y, w, h);
			c.state.dx = dx;
			c.state.dy = dy;
		}
	}
};

/**
 * Function: getWaypoints
 *
 * Returns the array of non-overlapping, unscaled points.
 */
mxShape.prototype.getWaypoints = function()
{
	var pts = this.points;
	var result = null;
	
	if (pts != null)
	{
		result = [];
	
		if (pts.length > 0)
		{
			var s = this.scale;
			var t = Math.max(s, 1);
			var p0 = pts[0];
			result.push(new mxPoint(p0.x / s, p0.y / s));
			
			for (var i = 1; i < pts.length; i++)
			{
				var pe = pts[i];
				
				if (Math.abs(p0.x - pe.x) >= t ||
					Math.abs(p0.y - pe.y) >= t)
				{
					result.push(new mxPoint(pe.x / s, pe.y / s));
				}
				
				p0 = pe;
			}
		}
	}
	
	return result;
};

/**
 * Function: configureCanvas
 * 
 * Sets the state of the canvas for drawing the shape.
 */
mxShape.prototype.configureCanvas = function(c, x, y, w, h)
{
	var dash = null;
	
	if (this.style != null)
	{
		dash = this.style['dashPattern'];		
	}

	c.setAlpha(this.opacity / 100);
	c.setFillAlpha(this.fillOpacity / 100);
	c.setStrokeAlpha(this.strokeOpacity / 100);

	// Sets alpha, colors and gradients
	if (this.isShadow != null)
	{
		c.setShadow(this.isShadow, this.shadowStyle);
	}
	
	// Dash pattern
	if (this.isDashed != null)
	{
		c.setDashed(this.isDashed, (this.style != null) ? mxUtils.getValue(
			this.style, mxConstants.STYLE_FIX_DASH, false) == 1 : false);
	}

	if (dash != null)
	{
		c.setDashPattern(dash);
	}

	if (this.fill != null && this.fill != mxConstants.NONE &&
		this.gradient && this.gradient != mxConstants.NONE)
	{
		var b = this.getGradientBounds(c, x, y, w, h);
		c.setGradient(this.fill, this.gradient, b.x, b.y,
			b.width, b.height, this.gradientDirection);
	}
	else
	{
		c.setFillColor(this.fill);
		c.setFillStyle(this.fillStyle, this.hachureGap,
			this.fillWeight, this.hachureAngle);
	}

	if (this.style != null)
	{
		if (this.style['linecap'] != null)
		{
			c.setLineCap(this.style['linecap']);
		}

		if (this.style['linejoin'] != null)
		{
			c.setLineJoin(this.style['linejoin']);
		}

		if (this.style['miterlimit'] != null)
		{
			c.setMiterLimit(this.style['miterlimit']);
		}
	}

	c.setStrokeColor(this.stroke);
	this.configurePointerEvents(c);
};

/**
 * Function: configurePointerEvents
 * 
 * Configures the pointer events for the given canvas.
 */
mxShape.prototype.configurePointerEvents = function(c)
{
	if (this.style != null && (!mxShape.forceFilledPointerEvents ||
		(this.fill == null || this.fill == mxConstants.NONE ||
		this.opacity == 0 || this.fillOpacity == 0)) &&
		mxUtils.getValue(this.style, mxConstants.STYLE_POINTER_EVENTS, '1') == '0')
	{
		c.pointerEvents = false;
	}
};

/**
 * Function: getGradientBounds
 * 
 * Returns the bounding box for the gradient box for this shape.
 */
mxShape.prototype.getGradientBounds = function(c, x, y, w, h)
{
	return new mxRectangle(x, y, w, h);
};

/**
 * Function: updateTransform
 * 
 * Sets the scale and rotation on the given canvas.
 */
mxShape.prototype.updateTransform = function(c, x, y, w, h)
{
	// NOTE: Currently, scale is implemented in state and canvas. This will
	// move to canvas in a later version, so that the states are unscaled
	// and untranslated and do not need an update after zooming or panning.
	c.scale(this.scale);
	c.rotate(this.getShapeRotation(), this.flipH, this.flipV, x + w / 2, y + h / 2);
};

/**
 * Function: paintVertexShape
 * 
 * Paints the vertex shape.
 */
mxShape.prototype.paintVertexShape = function(c, x, y, w, h)
{
	this.paintBackground(c, x, y, w, h);
	
	if (!this.outline || this.style == null || mxUtils.getValue(
		this.style, mxConstants.STYLE_BACKGROUND_OUTLINE, 0) == 0)
	{
		c.setShadow(false);
		this.paintForeground(c, x, y, w, h);
	}
};

/**
 * Function: paintBackground
 * 
 * Hook for subclassers. This implementation is empty.
 */
mxShape.prototype.paintBackground = function(c, x, y, w, h) { };

/**
 * Function: paintForeground
 * 
 * Hook for subclassers. This implementation is empty.
 */
mxShape.prototype.paintForeground = function(c, x, y, w, h) { };

/**
 * Function: paintEdgeShape
 * 
 * Hook for subclassers. This implementation is empty.
 */
mxShape.prototype.paintEdgeShape = function(c, pts) { };

/**
 * Function: getArcSize
 * 
 * Returns the arc size for the given dimension.
 */
mxShape.prototype.getArcSize = function(w, h)
{
	var r = 0;
	
	if (mxUtils.getValue(this.style, mxConstants.STYLE_ABSOLUTE_ARCSIZE, 0) == '1')
	{
		r = Math.min(w / 2, Math.min(h / 2, mxUtils.getValue(this.style,
			mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2));
	}
	else
	{
		var f = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE,
			mxConstants.RECTANGLE_ROUNDING_FACTOR * 100) / 100;
		r = Math.min(w * f, h * f);
	}
	
	return r;
};

/**
 * Function: paintGlassEffect
 * 
 * Paints the glass gradient effect.
 */
mxShape.prototype.paintGlassEffect = function(c, x, y, w, h, arc)
{
	var sw = Math.ceil(this.strokewidth / 2);
	var size = 0.4;
	
	c.setGradient('#ffffff', '#ffffff', x, y, w, h * 0.6, 'south', 0.9, 0.1);
	c.begin();
	arc += 2 * sw;
		
	if (this.isRounded)
	{
		c.moveTo(x - sw + arc, y - sw);
		c.quadTo(x - sw, y - sw, x - sw, y - sw + arc);
		c.lineTo(x - sw, y + h * size);
		c.quadTo(x + w * 0.5, y + h * 0.7, x + w + sw, y + h * size);
		c.lineTo(x + w + sw, y - sw + arc);
		c.quadTo(x + w + sw, y - sw, x + w + sw - arc, y - sw);
	}
	else
	{
		c.moveTo(x - sw, y - sw);
		c.lineTo(x - sw, y + h * size);
		c.quadTo(x + w * 0.5, y + h * 0.7, x + w + sw, y + h * size);
		c.lineTo(x + w + sw, y - sw);
	}
	
	c.close();
	c.fill();
};

/**
 * Function: addPoints
 * 
 * Paints the given points with rounded corners.
 */
mxShape.prototype.addPoints = function(c, pts, rounded, arcSize, close, exclude, initialMove)
{
	if (pts != null && pts.length > 0)
	{
		initialMove = (initialMove != null) ? initialMove : true;
		var pe = pts[pts.length - 1];
		
		// Adds virtual waypoint in the center between start and end point
		if (close && rounded)
		{
			pts = pts.slice();
			var p0 = pts[0];
			var wp = new mxPoint(pe.x + (p0.x - pe.x) / 2, pe.y + (p0.y - pe.y) / 2);
			pts.splice(0, 0, wp);
		}
	
		var pt = pts[0];
		var i = 1;
	
		// Draws the line segments
		if (initialMove)
		{
			c.moveTo(pt.x, pt.y);
		}
		else
		{
			c.lineTo(pt.x, pt.y);
		}
		
		while (i < ((close) ? pts.length : pts.length - 1))
		{
			var tmp = pts[mxUtils.mod(i, pts.length)];
			var dx = pt.x - tmp.x;
			var dy = pt.y - tmp.y;
	
			if (rounded && (dx != 0 || dy != 0) && (exclude == null || mxUtils.indexOf(exclude, i - 1) < 0))
			{
				// Draws a line from the last point to the current
				// point with a spacing of size off the current point
				// into direction of the last point
				var dist = Math.sqrt(dx * dx + dy * dy);
				var nx1 = dx * Math.min(arcSize, dist / 2) / dist;
				var ny1 = dy * Math.min(arcSize, dist / 2) / dist;
	
				var x1 = tmp.x + nx1;
				var y1 = tmp.y + ny1;
				c.lineTo(x1, y1);
	
				// Draws a curve from the last point to the current
				// point with a spacing of size off the current point
				// into direction of the next point
				var next = pts[mxUtils.mod(i + 1, pts.length)];
				
				// Uses next non-overlapping point
				while (i < pts.length - 2 && Math.round(next.x - tmp.x) == 0 && Math.round(next.y - tmp.y) == 0)
				{
					next = pts[mxUtils.mod(i + 2, pts.length)];
					i++;
				}
				
				dx = next.x - tmp.x;
				dy = next.y - tmp.y;
	
				dist = Math.max(1, Math.sqrt(dx * dx + dy * dy));
				var nx2 = dx * Math.min(arcSize, dist / 2) / dist;
				var ny2 = dy * Math.min(arcSize, dist / 2) / dist;
	
				var x2 = tmp.x + nx2;
				var y2 = tmp.y + ny2;
	
				c.quadTo(tmp.x, tmp.y, x2, y2);
				tmp = new mxPoint(x2, y2);
			}
			else
			{
				c.lineTo(tmp.x, tmp.y);
			}
	
			pt = tmp;
			i++;
		}
	
		if (close)
		{
			c.close();
		}
		else
		{
			c.lineTo(pe.x, pe.y);
		}
	}
};

/**
 * Function: resetStyles
 * 
 * Resets all styles.
 */
mxShape.prototype.resetStyles = function()
{
	this.initStyles();
	this.spacing = 0;
	
	delete this.fill;
	delete this.gradient;
	delete this.gradientDirection;
	delete this.stroke;
	delete this.startSize;
	delete this.endSize;
	delete this.startArrow;
	delete this.endArrow;
	delete this.direction;
	delete this.isShadow;
	delete this.isDashed;
	delete this.isRounded;
	delete this.glass;
};

/**
 * Function: apply
 * 
 * Applies the style of the given <mxCellState> to the shape. This
 * implementation assigns the following styles to local fields:
 * 
 * - <mxConstants.STYLE_FILLCOLOR> => fill
 * - <mxConstants.STYLE_GRADIENTCOLOR> => gradient
 * - <mxConstants.STYLE_GRADIENT_DIRECTION> => gradientDirection
 * - <mxConstants.STYLE_OPACITY> => opacity
 * - <mxConstants.STYLE_FILL_OPACITY> => fillOpacity
 * - <mxConstants.STYLE_STROKE_OPACITY> => strokeOpacity
 * - <mxConstants.STYLE_STROKECOLOR> => stroke
 * - <mxConstants.STYLE_STROKEWIDTH> => strokewidth
 * - <mxConstants.STYLE_SHADOW> => isShadow
 * - <mxConstants.STYLE_DASHED> => isDashed
 * - <mxConstants.STYLE_SPACING> => spacing
 * - <mxConstants.STYLE_STARTSIZE> => startSize
 * - <mxConstants.STYLE_ENDSIZE> => endSize
 * - <mxConstants.STYLE_ROUNDED> => isRounded
 * - <mxConstants.STYLE_STARTARROW> => startArrow
 * - <mxConstants.STYLE_ENDARROW> => endArrow
 * - <mxConstants.STYLE_ROTATION> => rotation
 * - <mxConstants.STYLE_DIRECTION> => direction
 * - <mxConstants.STYLE_GLASS> => glass
 *
 * This keeps a reference to the <style>. If you need to keep a reference to
 * the cell, you can override this method and store a local reference to
 * state.cell or the <mxCellState> itself. If <outline> should be true, make
 * sure to set it before calling this method.
 *
 * Parameters:
 *
 * state - <mxCellState> of the corresponding cell.
 */
mxShape.prototype.apply = function(state)
{
	this.state = state;
	this.style = state.style;

	if (this.style != null)
	{
		this.fill = mxUtils.getValue(this.style, mxConstants.STYLE_FILLCOLOR, this.fill);
		this.gradient = mxUtils.getValue(this.style, mxConstants.STYLE_GRADIENTCOLOR, this.gradient);
		this.gradientDirection = mxUtils.getValue(this.style, mxConstants.STYLE_GRADIENT_DIRECTION, this.gradientDirection);
		this.opacity = mxUtils.getValue(this.style, mxConstants.STYLE_OPACITY, this.opacity);
		this.fillOpacity = mxUtils.getValue(this.style, mxConstants.STYLE_FILL_OPACITY, this.fillOpacity);
		this.fillStyle = mxUtils.getValue(this.style,  mxConstants.STYLE_FILL_STYLE, null);
		this.hachureGap = mxUtils.getValue(this.style, mxConstants.STYLE_HACHURE_GAP, null);
		this.hachureAngle = mxUtils.getValue(this.style, mxConstants.STYLE_HACHURE_ANGLE, null);
		this.fillWeight = mxUtils.getValue(this.style, mxConstants.STYLE_FILL_WEIGHT, null);
		this.strokeOpacity = mxUtils.getValue(this.style, mxConstants.STYLE_STROKE_OPACITY, this.strokeOpacity);
		this.stroke = mxUtils.getValue(this.style, mxConstants.STYLE_STROKECOLOR, this.stroke);
		this.strokewidth = mxUtils.getNumber(this.style, mxConstants.STYLE_STROKEWIDTH, this.strokewidth);
		this.spacing = mxUtils.getValue(this.style, mxConstants.STYLE_SPACING, this.spacing);
		this.startSize = mxUtils.getNumber(this.style, mxConstants.STYLE_STARTSIZE, this.startSize);
		this.endSize = mxUtils.getNumber(this.style, mxConstants.STYLE_ENDSIZE, this.endSize);
		this.startArrow = mxUtils.getValue(this.style, mxConstants.STYLE_STARTARROW, this.startArrow);
		this.endArrow = mxUtils.getValue(this.style, mxConstants.STYLE_ENDARROW, this.endArrow);
		this.rotation = mxUtils.getValue(this.style, mxConstants.STYLE_ROTATION, this.rotation);
		this.direction = mxUtils.getValue(this.style, mxConstants.STYLE_DIRECTION, this.direction);
		this.flipH = mxUtils.getValue(this.style, mxConstants.STYLE_FLIPH, 0) == 1;
		this.flipV = mxUtils.getValue(this.style, mxConstants.STYLE_FLIPV, 0) == 1;	
		
		// Legacy support for stencilFlipH/V
		if (this.stencil != null)
		{
			this.flipH = mxUtils.getValue(this.style, 'stencilFlipH', 0) == 1 || this.flipH;
			this.flipV = mxUtils.getValue(this.style, 'stencilFlipV', 0) == 1 || this.flipV;
		}
		
		if (this.direction == mxConstants.DIRECTION_NORTH || this.direction == mxConstants.DIRECTION_SOUTH)
		{
			var tmp = this.flipH;
			this.flipH = this.flipV;
			this.flipV = tmp;
		}

		this.isShadow = mxUtils.getValue(this.style, mxConstants.STYLE_SHADOW, this.isShadow) == 1;
		this.isDashed = mxUtils.getValue(this.style, mxConstants.STYLE_DASHED, this.isDashed) == 1;
		this.isRounded = mxUtils.getValue(this.style, mxConstants.STYLE_ROUNDED, this.isRounded) == 1;
		this.glass = mxUtils.getValue(this.style, mxConstants.STYLE_GLASS, this.glass) == 1;

		if (this.fill == mxConstants.NONE)
		{
			this.fill = null;
		}

		if (this.gradient == mxConstants.NONE)
		{
			this.gradient = null;
		}

		if (this.stroke == mxConstants.NONE)
		{
			this.stroke = null;
		}
	}
};

/**
 * Function: setCursor
 * 
 * Sets the cursor on the given shape.
 *
 * Parameters:
 *
 * cursor - The cursor to be used.
 */
mxShape.prototype.setCursor = function(cursor)
{
	if (cursor == null)
	{
		cursor = '';
	}
	
	this.cursor = cursor;

	if (this.node != null)
	{
		this.node.style.cursor = cursor;
	}
};

/**
 * Function: getCursor
 * 
 * Returns the current cursor.
 */
mxShape.prototype.getCursor = function()
{
	return this.cursor;
};

/**
 * Function: isRoundable
 * 
 * Hook for subclassers.
 */
mxShape.prototype.isRoundable = function()
{
	return false;
};

/**
 * Function: isGlassable
 *
 * Hook for subclassers. Returns true if the shape paints the glass effect
 * (see <mxConstants.STYLE_GLASS>).
 */
mxShape.prototype.isGlassable = function()
{
	return false;
};

/**
 * Function: getSvgBoundingBox
 *
 * Returns the SVG bounding box of the painted geometry. HTML text painted
 * by the shape (see <mxSvgCanvas2D.text>) is excluded from the measurement
 * as its foreignObject is sized to the canvas (see
 * <mxSvgCanvas2D.updateTextNodes>), so getBBox would return a box from the
 * SVG origin to the shape that grows with the canvas on every validation.
 */
mxShape.prototype.getSvgBoundingBox = function()
{
	var result = null;

	if (this.node != null && this.node.ownerSVGElement != null)
	{
		var removed = this.removeForeignObjectNodes();

		try
		{
			var b = this.node.getBBox();

			if (b.width > 0 && b.height > 0)
			{
				result = this.getScreenRectangle(new mxRectangle(b.x, b.y, b.width, b.height));

				// Adds stroke width
				if (this.stroke != null)
				{
					result.grow(this.strokewidth * this.scale / 2);
				}
			}
		}
		catch(e)
		{
			// fallback to shape bbox
		}

		// Restores the nodes in reverse order as the next sibling
		// of a removed node may be a removed node itself
		for (var i = removed.length - 1; i >= 0; i--)
		{
			this.node.insertBefore(removed[i].node, removed[i].next);
		}
	}

	return result;
};

/**
 * Function: removeForeignObjectNodes
 *
 * Removes the child nodes of <node> that contain a foreignObject and returns
 * them in document order with the next sibling they were removed from so
 * they can be restored at their original positions.
 */
mxShape.prototype.removeForeignObjectNodes = function()
{
	var result = [];
	var fos = this.node.getElementsByTagNameNS(mxConstants.NS_SVG, 'foreignObject');
	var nodes = [];

	// Copies the live collection into the child nodes of node before removal
	for (var i = 0; i < fos.length; i++)
	{
		var child = fos[i];

		while (child.parentNode != null && child.parentNode != this.node)
		{
			child = child.parentNode;
		}

		if (child.parentNode == this.node && mxUtils.indexOf(nodes, child) < 0)
		{
			nodes.push(child);
		}
	}

	for (var i = 0; i < nodes.length; i++)
	{
		result.push({node: nodes[i], next: nodes[i].nextSibling});
		this.node.removeChild(nodes[i]);
	}

	return result;
};

/**
 * Function: getShapeBoundingBox
 *
 * Returns the shape bounding box.
 */
mxShape.prototype.getShapeBoundingBox = function()
{
	var bbox = null;

	if (this.bounds != null)
	{
		bbox = this.createBoundingBox();
		
		if (bbox != null)
		{
			this.augmentBoundingBox(bbox);
			var rot = this.getShapeRotation();
			
			if (rot != 0)
			{
				bbox = mxUtils.getBoundingBox(bbox, rot);
			}
		}
	}

	return bbox;
};

/**
 * Function: createBoundingBox
 *
 * Returns a new rectangle that represents the bounding box of the bare shape
 * with no shadows or strokewidths.
 */
mxShape.prototype.createBoundingBox = function()
{
	var bb = this.bounds.clone();

	if ((this.stencil != null && (this.direction == mxConstants.DIRECTION_NORTH ||
		this.direction == mxConstants.DIRECTION_SOUTH)) || this.isPaintBoundsInverted())
	{
		bb.rotate90();
	}
	
	return bb;
};

/**
 * Function: augmentBoundingBox
 *
 * Augments the bounding box with the strokewidth and shadow offsets.
 */
mxShape.prototype.augmentBoundingBox = function(bbox)
{
	this.augmentShadowBoundingBox(bbox);

	// Adds stroke width
	if (this.stroke != null)
	{
		bbox.grow(this.strokewidth * this.scale / 2);
	}
};

/**
 * Function: augmentShadowBoundingBox
 *
 * Augments the bounding box with the shadow offsets.
 */
mxShape.prototype.augmentShadowBoundingBox = function(bbox)
{
	if (this.isShadow)
	{
		var ss = this.getShadowStyle();
		var px = this.getPixelSize();

		if (ss.dx < 0)
		{
			bbox.x += ss.dx * px;
			bbox.width -= ss.dx * px;
		}

		if (ss.dy < 0)
		{
			bbox.y += ss.dy * px;
			bbox.height -= ss.dy * px;
		}

		// Rounds up to pixels without floating point noise
		bbox.grow(Math.max(ss.blur, 0) * this.scale * 2);
		bbox.width += Math.ceil(mxUtils.unscale(Math.max(ss.dx, 0) * this.scale, px)) * px;
		bbox.height += Math.ceil(mxUtils.unscale(Math.max(ss.dy, 0) * this.scale, px)) * px;
	}
};

/**
 * Function: getPixelSize
 *
 * Returns the length of a screen pixel in the units of this shape for
 * rules that use pixel constants (see <mxGraphView.getPixelSize>), which
 * is 1 if the shape is in model units.
 */
mxShape.prototype.getPixelSize = function()
{
	return (!this.inModelUnits && this.state != null && this.state.view != null &&
		this.state.view.getPixelSize != null) ? this.state.view.getPixelSize() : 1;
};

/**
 * Function: updateBoundingBox
 *
 * Updates the <boundingBox> for this shape using <createBoundingBox> and
 * <augmentBoundingBox> and stores the result in <boundingBox>.
 */
mxShape.prototype.updateBoundingBox = function()
{
	var bbox = (this.useSvgBoundingBox) ? this.getSvgBoundingBox() : null;

	if (bbox == null)
	{
		bbox = this.getShapeBoundingBox();
	}

	this.boundingBox = bbox;
};

/**
 * Function: isPaintBoundsInverted
 * 
 * Returns true if the bounds should be inverted.
 */
mxShape.prototype.isPaintBoundsInverted = function()
{
	// Stencil implements inversion via aspect
	return this.stencil == null && (this.direction == mxConstants.DIRECTION_NORTH ||
			this.direction == mxConstants.DIRECTION_SOUTH);
};

/**
 * Function: getRotation
 * 
 * Returns the rotation from the style.
 */
mxShape.prototype.getRotation = function()
{
	return (this.rotation != null) ? this.rotation : 0;
};

/**
 * Function: getTextRotation
 * 
 * Returns the rotation for the text label.
 */
mxShape.prototype.getTextRotation = function()
{
	var rot = this.getRotation();
	
	if (mxUtils.getValue(this.style, mxConstants.STYLE_HORIZONTAL, 1) != 1)
	{
		rot += mxText.prototype.verticalTextRotation;
	}
	
	return rot;
};

/**
 * Function: getShapeRotation
 * 
 * Returns the actual rotation of the shape.
 */
mxShape.prototype.getShapeRotation = function()
{
	var rot = this.getRotation();
	
	if (this.direction != null)
	{
		if (this.direction == mxConstants.DIRECTION_NORTH)
		{
			rot += 270;
		}
		else if (this.direction == mxConstants.DIRECTION_WEST)
		{
			rot += 180;
		}
		else if (this.direction == mxConstants.DIRECTION_SOUTH)
		{
			rot += 90;
		}
	}
	
	return rot;
};

/**
 * Function: createTransparentSvgRectangle
 * 
 * Adds a transparent rectangle that catches all events.
 */
mxShape.prototype.createTransparentSvgRectangle = function(x, y, w, h)
{
	var rect = document.createElementNS(mxConstants.NS_SVG, 'rect');
	rect.setAttribute('x', x);
	rect.setAttribute('y', y);
	rect.setAttribute('width', w);
	rect.setAttribute('height', h);
	rect.setAttribute('fill', 'none');
	rect.setAttribute('stroke', 'none');
	rect.setAttribute('pointer-events', 'all');
	
	return rect;
};

/**
 * Function: setTransparentBackgroundImage
 * 
 * Sets a transparent background CSS style to catch all events.
 * 
 * Paints the line shape.
 */
mxShape.prototype.setTransparentBackgroundImage = function(node)
{
	node.style.backgroundImage = 'url(\'' + mxClient.imageBasePath + '/transparent.gif\')';
};

/**
 * Function: intersectsRectangle
 * 
 * Returns true if the shape intersects the given rectangle.
 */
mxShape.prototype.intersectsRectangle = function(rect, ignoreNode)
{
	return rect != null && (ignoreNode || (this.node != null && this.node.style.display != 'none' &&
		this.node.style.visibility != 'hidden')) && mxUtils.intersects(this.bounds, rect, true);
};

/**
 * Function: releaseSvgGradients
 * 
 * Paints the line shape.
 */
mxShape.prototype.releaseSvgGradients = function(grads)
{
	if (grads != null)
	{
		for (var key in grads)
		{
			var gradient = grads[key];
			
			if (gradient != null)
			{
				gradient.mxRefCount = (gradient.mxRefCount || 0) - 1;
				
				if (gradient.mxRefCount == 0 && gradient.parentNode != null)
				{
					gradient.parentNode.removeChild(gradient);
				}
			}
		}
	}
};

/**
 * Function: releaseSvgFillPatterns
 * 
 * Release not needed Svg Patterns.
 */
mxShape.prototype.releaseSvgFillPatterns = function(patterns)
{
	if (patterns != null)
	{
		for (var key in patterns)
		{
			var pattern = patterns[key];
			
			if (pattern != null)
			{
				pattern.mxRefCount = (pattern.mxRefCount || 0) - 1;
				
				if (pattern.mxRefCount == 0 && pattern.parentNode != null)
				{
					pattern.parentNode.removeChild(pattern);
				}
			}
		}
	}
};

/**
 * Function: destroy
 *
 * Destroys the shape by removing it from the DOM and releasing the DOM
 * node associated with the shape using <mxEvent.release>.
 */
mxShape.prototype.destroy = function()
{
	if (this.node != null)
	{
		mxEvent.release(this.node);
		
		if (this.node.parentNode != null)
		{
			this.node.parentNode.removeChild(this.node);
		}
		
		this.node = null;
	}
	
	// Decrements refCount and removes unused
	this.releaseSvgGradients(this.oldGradients);
	this.releaseSvgFillPatterns(this.oldFillPatterns);
	this.oldGradients = null;
	this.oldFillPatterns = null;
};

;
// ---- mxgraph/src/shape/mxActor.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxActor
 *
 * Extends <mxShape> to implement an actor shape. If a custom shape with one
 * filled area is needed, then this shape's <redrawPath> should be overridden.
 * 
 * Example:
 * 
 * (code)
 * function SampleShape() { }
 * 
 * SampleShape.prototype = new mxActor();
 * SampleShape.prototype.constructor = vsAseShape;
 * 
 * mxCellRenderer.registerShape('sample', SampleShape);
 * SampleShape.prototype.redrawPath = function(path, x, y, w, h)
 * {
 *   path.moveTo(0, 0);
 *   path.lineTo(w, h);
 *   // ...
 *   path.close();
 * }
 * (end)
 * 
 * This shape is registered under <mxConstants.SHAPE_ACTOR> in
 * <mxCellRenderer>.
 * 
 * Constructor: mxActor
 *
 * Constructs a new actor shape.
 * 
 * Parameters:
 * 
 * bounds - <mxRectangle> that defines the bounds. This is stored in
 * <mxShape.bounds>.
 * fill - String that defines the fill color. This is stored in <fill>.
 * stroke - String that defines the stroke color. This is stored in <stroke>.
 * strokewidth - Optional integer that defines the stroke width. Default is
 * 1. This is stored in <strokewidth>.
 */
function mxActor(bounds, fill, stroke, strokewidth)
{
	mxShape.call(this);
	this.bounds = bounds;
	this.fill = fill;
	this.stroke = stroke;
	this.strokewidth = (strokewidth != null) ? strokewidth : 1;
};

/**
 * Extends mxShape.
 */
mxUtils.extend(mxActor, mxShape);

/**
 * Function: paintVertexShape
 * 
 * Redirects to redrawPath for subclasses to work.
 */
mxActor.prototype.paintVertexShape = function(c, x, y, w, h)
{
	c.translate(x, y);
	c.begin();
	this.redrawPath(c, x, y, w, h);
	c.fillAndStroke();
};

/**
 * Function: redrawPath
 *
 * Draws the path for this shape.
 */
mxActor.prototype.redrawPath = function(c, x, y, w, h)
{
	var width = w/3;
	c.moveTo(0, h);
	c.curveTo(0, 3 * h / 5, 0, 2 * h / 5, w / 2, 2 * h / 5);
	c.curveTo(w / 2 - width, 2 * h / 5, w / 2 - width, 0, w / 2, 0);
	c.curveTo(w / 2 + width, 0, w / 2 + width, 2 * h / 5, w / 2, 2 * h / 5);
	c.curveTo(w, 2 * h / 5, w, 3 * h / 5, w, h);
	c.close();
};

;
// ---- mxgraph/src/shape/mxRectangleShape.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxRectangleShape
 *
 * Extends <mxShape> to implement a rectangle shape.
 * This shape is registered under <mxConstants.SHAPE_RECTANGLE>
 * in <mxCellRenderer>.
 * 
 * Constructor: mxRectangleShape
 *
 * Constructs a new rectangle shape.
 * 
 * Parameters:
 * 
 * bounds - <mxRectangle> that defines the bounds. This is stored in
 * <mxShape.bounds>.
 * fill - String that defines the fill color. This is stored in <fill>.
 * stroke - String that defines the stroke color. This is stored in <stroke>.
 * strokewidth - Optional integer that defines the stroke width. Default is
 * 1. This is stored in <strokewidth>.
 */
function mxRectangleShape(bounds, fill, stroke, strokewidth)
{
	mxShape.call(this);
	this.bounds = bounds;
	this.fill = fill;
	this.stroke = stroke;
	this.strokewidth = (strokewidth != null) ? strokewidth : 1;
};

/**
 * Extends mxShape.
 */
mxUtils.extend(mxRectangleShape, mxShape);

/**
 * Function: isHtmlAllowed
 *
 * Returns true for non-rounded, non-rotated shapes with no glass gradient.
 */
mxRectangleShape.prototype.isHtmlAllowed = function()
{
	var events = true;
	
	if (this.style != null)
	{
		events = mxUtils.getValue(this.style, mxConstants.STYLE_POINTER_EVENTS, '1') == '1';		
	}
	
	return !this.isRounded && !this.glass && this.rotation == 0 && (events ||
		(this.fill != null && this.fill != mxConstants.NONE));
};

/**
 * Function: paintBackground
 * 
 * Generic background painting implementation.
 */
mxRectangleShape.prototype.paintBackground = function(c, x, y, w, h)
{
	if (this.isRounded)
	{
		var r = 0;
		
		if (mxUtils.getValue(this.style, mxConstants.STYLE_ABSOLUTE_ARCSIZE, 0) == '1')
		{
			r = Math.min(w / 2, Math.min(h / 2, mxUtils.getValue(this.style,
				mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2));
		}
		else
		{
			var f = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE,
				mxConstants.RECTANGLE_ROUNDING_FACTOR * 100) / 100;
			r = Math.min(w * f, h * f);
		}
		
		c.roundrect(x, y, w, h, r, r);
	}
	else
	{
		c.rect(x, y, w, h);
	}
		
	c.fillAndStroke();
};

/**
 * Function: isRoundable
 * 
 * Adds roundable support.
 */
mxRectangleShape.prototype.isRoundable = function()
{
	return true;
};

/**
 * Function: isGlassable
 *
 * Adds glass support.
 */
mxRectangleShape.prototype.isGlassable = function()
{
	return true;
};

/**
 * Function: getFooterSize
 *
 * Returns the size of the footer, the filled and bordered region painted at
 * the bottom of the rectangle. Default is 0 (no footer).
 */
mxRectangleShape.prototype.getFooterSize = function()
{
	return Math.max(0, mxUtils.getValue(this.style,
		mxConstants.STYLE_FOOTER_SIZE, 0));
};

/**
 * Function: getLabelBounds
 *
 * Excludes the footer region from the label bounds.
 */
mxRectangleShape.prototype.getLabelBounds = function(rect)
{
	var footer = this.getFooterSize() * this.scale;

	if (footer > 0)
	{
		rect = new mxRectangle(rect.x, rect.y, rect.width,
			rect.height - Math.min(rect.height, footer));
	}

	return rect;
};

/**
 * Function: paintForeground
 *
 * Generic background painting implementation.
 */
mxRectangleShape.prototype.paintForeground = function(c, x, y, w, h)
{
	var footer = Math.min(h, this.getFooterSize());

	if (footer > 0 && !this.outline)
	{
		this.paintFooter(c, x, y, w, h, footer);
	}

	if (this.glass && !this.outline && this.fill != null && this.fill != mxConstants.NONE)
	{
		this.paintGlassEffect(c, x, y, w, h, this.getArcSize(w + this.strokewidth, h + this.strokewidth));
	}
};

/**
 * Function: paintFooter
 *
 * Paints the footer, a filled region at the bottom of the rectangle. The
 * footer follows the rounded corners of the rectangle when rounded, tracing
 * the border exactly even when the footer is shorter than the arc radius.
 * The path is filled and stroked with <mxConstants.STYLE_FOOTER_COLOR>
 * (default is the stroke color), so the footer paints over the bottom
 * border and reaches the outer edge of the shape.
 */
mxRectangleShape.prototype.paintFooter = function(c, x, y, w, h, footer)
{
	var color = mxUtils.getValue(this.style,
		mxConstants.STYLE_FOOTER_COLOR, this.stroke);
	var r = (this.isRounded) ? this.getArcSize(w, h) : 0;
	var rr = Math.min(w / 2, r);

	if (color != null && color != mxConstants.NONE)
	{
		c.setFillColor(color);
		c.setStrokeColor(color);
	}

	c.setShadow(false);
	c.begin();

	if (footer >= r)
	{
		// Footer clears the corners: straight sides plus the full rounding
		c.moveTo(x, y + h - footer);
		c.lineTo(x, y + h - r);
		c.quadTo(x, y + h, x + rr, y + h);
		c.lineTo(x + w - rr, y + h);
		c.quadTo(x + w, y + h, x + w, y + h - r);
		c.lineTo(x + w, y + h - footer);
	}
	else
	{
		// Footer falls inside the corners: trace the border (radius r)
		// from where its quadratic crosses y = h - footer (split at t)
		var t = 1 - Math.sqrt(footer / r);
		var px = rr * t * t;
		var bx = rr * t;
		c.moveTo(x + px, y + h - footer);
		c.quadTo(x + bx, y + h, x + rr, y + h);
		c.lineTo(x + w - rr, y + h);
		c.quadTo(x + w - bx, y + h, x + w - px, y + h - footer);
	}

	c.close();

	if (color != null && color != mxConstants.NONE)
	{
		c.fillAndStroke();
	}
	else
	{
		c.stroke();
	}
};

;
// ---- mxgraph/src/shape/mxPolyline.js
/**
 * Copyright (c) 2006-2026, JGraph Holdings Ltd
 * Copyright (c) 2006-2026, draw.io AG
 */
/**
 * Class: mxPolyline
 *
 * Extends <mxShape> to implement a polyline (a line with multiple points).
 * This shape is registered under <mxConstants.SHAPE_POLYLINE> in
 * <mxCellRenderer>.
 * 
 * Constructor: mxPolyline
 *
 * Constructs a new polyline shape.
 * 
 * Parameters:
 * 
 * points - Array of <mxPoints> that define the points. This is stored in
 * <mxShape.points>.
 * stroke - String that defines the stroke color. Default is 'black'. This is
 * stored in <stroke>.
 * strokewidth - Optional integer that defines the stroke width. Default is
 * 1. This is stored in <strokewidth>.
 */
function mxPolyline(points, stroke, strokewidth)
{
	mxShape.call(this);
	this.points = points;
	this.stroke = stroke;
	this.strokewidth = (strokewidth != null) ? strokewidth : 1;
};

/**
 * Extends mxShape.
 */
mxUtils.extend(mxPolyline, mxShape);

/**
 * Function: getRotation
 * 
 * Returns 0.
 */
mxPolyline.prototype.getRotation = function()
{
	return 0;
};

/**
 * Function: getShapeRotation
 * 
 * Returns 0.
 */
mxPolyline.prototype.getShapeRotation = function()
{
	return 0;
};

/**
 * Function: isPaintBoundsInverted
 * 
 * Returns false.
 */
mxPolyline.prototype.isPaintBoundsInverted = function()
{
	return false;
};

/**
 * Function: paintEdgeShape
 * 
 * Paints the line shape.
 */
mxPolyline.prototype.paintEdgeShape = function(c, pts)
{
	var prev = c.pointerEventsValue;
	c.pointerEventsValue = 'stroke';
	
	if (this.style != null && this.style[mxConstants.STYLE_BEZIER] == 1)
	{
		this.paintBezierLine(c, pts);
	}
	else if (this.style != null && this.style[mxConstants.STYLE_CURVED] == 1)
	{
		this.paintCurvedLine(c, pts);
	}
	else
	{
		this.paintLine(c, pts, this.isRounded);
	}
	
	c.pointerEventsValue = prev;
};

/**
 * Function: paintLine
 * 
 * Paints the line shape.
 */
mxPolyline.prototype.paintLine = function(c, pts, rounded)
{
	var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
	c.begin();
	this.addPoints(c, pts, rounded, arcSize, false);
	c.stroke();
};

/**
 * Function: paintCurvedLine
 * 
 * Paints a curved line.
 */
mxPolyline.prototype.paintCurvedLine = function(c, pts)
{
	c.begin();
	
	var pt = pts[0];
	var n = pts.length;
	
	c.moveTo(pt.x, pt.y);
	
	for (var i = 1; i < n - 2; i++)
	{
		var p0 = pts[i];
		var p1 = pts[i + 1];
		var ix = (p0.x + p1.x) / 2;
		var iy = (p0.y + p1.y) / 2;
		
		c.quadTo(p0.x, p0.y, ix, iy);
	}
	
	var p0 = pts[n - 2];
	var p1 = pts[n - 1];
	
	c.quadTo(p0.x, p0.y, p1.x, p1.y);
	c.stroke();
};

/**
 * Function: paintBezierLine
 * 
 * Paints a cubic bezier curve using the points directly as control points.
 * 
 * Points are interpreted as: [anchor0, cp1, cp2, anchor1, cp3, cp4, anchor2, ...]
 * - Point 0: Start anchor (moveTo)
 * - Points 1,2,3: First bezier segment (cp1, cp2, end anchor)
 * - Points 4,5,6: Second bezier segment (cp1, cp2, end anchor)
 * - etc.
 * 
 * Total points should be 3n+1 where n is the number of bezier segments.
 * For 2 points, draws a straight line.
 * For other counts that don't fit the pattern, falls back to straight lines
 * between remaining points.
 */
mxPolyline.prototype.paintBezierLine = function(c, pts)
{
	var n = pts.length;

	if (n < 2)
	{
		return;
	}

	c.begin();
	c.moveTo(pts[0].x, pts[0].y);

	// Handle simple 2-point case (straight line)
	if (n == 2)
	{
		c.lineTo(pts[1].x, pts[1].y);
		c.stroke();
		return;
	}

	// If points fit 3n+1 pattern, use them directly as cubic bezier control points
	if ((n - 1) % 3 == 0)
	{
		for (var i = 1; i + 2 < n; i += 3)
		{
			c.curveTo(pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y,
				pts[i + 2].x, pts[i + 2].y);
		}
	}
	else
	{
		// Points are through-points (e.g. from edge style routing),
		// use curved line interpolation
		for (var i = 1; i < n - 2; i++)
		{
			var p0 = pts[i];
			var p1 = pts[i + 1];
			var ix = (p0.x + p1.x) / 2;
			var iy = (p0.y + p1.y) / 2;

			c.quadTo(p0.x, p0.y, ix, iy);
		}

		c.quadTo(pts[n - 2].x, pts[n - 2].y, pts[n - 1].x, pts[n - 1].y);
	}

	c.stroke();
};
;
// ---- mxgraph/src/shape/mxCylinder.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxCylinder
 *
 * Extends <mxShape> to implement an cylinder shape. If a
 * custom shape with one filled area and an overlay path is
 * needed, then this shape's <redrawPath> should be overridden.
 * This shape is registered under <mxConstants.SHAPE_CYLINDER>
 * in <mxCellRenderer>.
 * 
 * Constructor: mxCylinder
 *
 * Constructs a new cylinder shape.
 * 
 * Parameters:
 * 
 * bounds - <mxRectangle> that defines the bounds. This is stored in
 * <mxShape.bounds>.
 * fill - String that defines the fill color. This is stored in <fill>.
 * stroke - String that defines the stroke color. This is stored in <stroke>.
 * strokewidth - Optional integer that defines the stroke width. Default is
 * 1. This is stored in <strokewidth>.
 */
function mxCylinder(bounds, fill, stroke, strokewidth)
{
	mxShape.call(this);
	this.bounds = bounds;
	this.fill = fill;
	this.stroke = stroke;
	this.strokewidth = (strokewidth != null) ? strokewidth : 1;
};

/**
 * Extends mxShape.
 */
mxUtils.extend(mxCylinder, mxShape);

/**
 * Variable: maxHeight
 *
 * Defines the maximum height of the top and bottom part
 * of the cylinder shape.
 */
mxCylinder.prototype.maxHeight = 40;

/**
 * Function: paintVertexShape
 * 
 * Redirects to redrawPath for subclasses to work.
 */
mxCylinder.prototype.paintVertexShape = function(c, x, y, w, h)
{
	c.translate(x, y);
	c.begin();
	this.redrawPath(c, x, y, w, h, false);
	c.fillAndStroke();
	
	if (!this.outline || this.style == null || mxUtils.getValue(
		this.style, mxConstants.STYLE_BACKGROUND_OUTLINE, 0) == 0)
	{
		c.setShadow(false);
		c.begin();
		this.redrawPath(c, x, y, w, h, true);
		c.stroke();
	}
};

/**
 * Function: getCylinderSize
 *
 * Returns the cylinder size.
 */
mxCylinder.prototype.getCylinderSize = function(x, y, w, h)
{
	return Math.min(this.maxHeight, Math.round(h / 5));
};

/**
 * Function: redrawPath
 *
 * Draws the path for this shape.
 */
mxCylinder.prototype.redrawPath = function(c, x, y, w, h, isForeground)
{
	var dy = this.getCylinderSize(x, y, w, h);
	
	if ((isForeground && this.fill != null) || (!isForeground && this.fill == null))
	{
		c.moveTo(0, dy);
		c.curveTo(0, 2 * dy, w, 2 * dy, w, dy);
		
		// Needs separate shapes for correct hit-detection
		if (!isForeground)
		{
			c.stroke();
			c.begin();
		}
	}
	
	if (!isForeground)
	{
		c.moveTo(0, dy);
		c.curveTo(0, -dy / 3, w, -dy / 3, w, dy);
		c.lineTo(w, h - dy);
		c.curveTo(w, h + dy / 3, 0, h + dy / 3, 0, h - dy);
		c.close();
	}
};

;
// ---- mxgraph/src/shape/mxStencil.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxStencil
 *
 * Implements a generic shape which is based on a XML node as a description.
 * 
 * shape:
 * 
 * The outer element is *shape*, that has attributes:
 * 
 * - "name", string, required. The stencil name that uniquely identifies the shape.
 * - "w" and "h" are optional decimal view bounds. This defines your co-ordinate
 * system for the graphics operations in the shape. The default is 100,100.
 * - "aspect", optional string. Either "variable", the default, or "fixed". Fixed
 * means always render the shape with the aspect ratio defined by the ratio w/h.
 * Variable causes the ratio to match that of the geometry of the current vertex.
 * - "strokewidth", optional string. Either an integer or the string "inherit".
 * "inherit" indicates that the strokeWidth of the cell is only changed on scaling,
 * not on resizing. Default is "1".
 * If numeric values are used, the strokeWidth of the cell is changed on both
 * scaling and resizing and the value defines the multiple that is applied to
 * the width.
 * 
 * connections:
 * 
 * If you want to define specific fixed connection points on the shape use the
 * *connections* element. Each *constraint* element within connections defines
 * a fixed connection point on the shape. Constraints have attributes:
 * 
 * - "perimeter", required. 1 or 0. 0 sets the connection point where specified
 * by x,y. 1 Causes the position of the connection point to be extrapolated from
 * the center of the shape, through x,y to the point of intersection with the
 * perimeter of the shape.
 * - "x" and "y" are the position of the fixed point relative to the bounds of
 * the shape. They can be automatically adjusted if perimeter=1. So, (0,0) is top
 * left, (0.5,0.5) the center, (1,0.5) the center of the right hand edge of the
 * bounds, etc. Values may be less than 0 or greater than 1 to be positioned
 * outside of the shape.
 * - "dx" and "dy", optional numbers. Absolute offsets that are added to the
 * position given by x and y, in the coordinates of the shape, so they are
 * scaled with the zoom but not with the size of the shape (eg. x="1" dx="-10"
 * is always 10 pixels left of the right edge at 100 %). Default is 0.
 * - "name", optional string. A unique identifier for the port on the shape.
 * 
 * background and foreground:
 * 
 * The path of the graphics drawing is split into two elements, *foreground* and
 * *background*. The split is to define which part any shadow applied to the shape
 * is derived from (the background). This, generally, means the background is the
 * line tracing of the outside of the shape, but not always.
 * 
 * Any stroke, fill or fillstroke of a background must be the first element of the
 * foreground element, they must not be used within *background*. If the background
 * is empty, this is not required.
 * 
 * Because the background cannot have any fill or stroke, it can contain only one
 * *path*, *rect*, *roundrect* or *ellipse* element (or none). It can also not
 * include *image*, *text* or *include-shape*.
 * 
 * Note that the state, styling and drawing in mxGraph stencils is very close in
 * design to that of HTML 5 canvas. Tutorials on this subject, if you're not
 * familiar with the topic, will give a good high-level introduction to the
 * concepts used.
 * 
 * State:
 * 
 * Rendering within the foreground and background elements has the concept of
 * state. There are two types of operations other than state save/load, styling
 * and drawing. The styling operations change the current state, so you can save
 * the current state with <save/> and pull the last saved state from the state
 * stack using <restore/>.
 * 
 * Styling:
 * 
 * The elements that change colors within the current state all take a hash
 * prefixed hex color code (eg. "#FFEA80"), or "fill", "stroke" or "font" to
 * reference the current state.
 * 
 * - *strokecolor*, this sets the color that drawing paths will be rendered in
 * when a stroke or fillstroke command is issued.
 * - *fillcolor*, this sets the color that the inside of closed paths will be
 * rendered in when a fill or fillstroke command is issued.
 * - *fontcolor*, this sets the color that fonts are rendered in when text is drawn.
 * 
 * *alpha* defines the degree of transparency used between 1.0 for fully opaque
 * and 0.0 for fully transparent.
 * 
 * *fillalpha* defines the degree of fill transparency used between 1.0 for fully
 * opaque and 0.0 for fully transparent.
 * 
 * *strokealpha* defines the degree of stroke transparency used between 1.0 for
 * fully opaque and 0.0 for fully transparent.
 * 
 * *strokewidth* defines the integer thickness of drawing elements rendered by
 * stroking. Use fixed="1" to apply the value as-is, without scaling.
 * 
 * *dashed* is "1" for dashing enabled and "0" for disabled.
 * 
 * When *dashed* is enabled the current dash pattern, defined by *dashpattern*,
 * is used on strokes. dashpattern is a sequence of space separated "on, off"
 * lengths that define what distance to paint the stroke for, then what distance
 * to paint nothing for, repeat... The default is "3 3". You could define a more
 * complex pattern with "5 3 2 6", for example. Generally, it makes sense to have
 * an even number of elements in the dashpattern, but that's not required.
 * 
 * *linejoin*, *linecap* and *miterlimit* are best explained by the Mozilla page
 * on Canvas styling (about halfway down). The values are all the same except we
 * use "flat" for linecap, instead of Canvas' "butt".
 * 
 * For font styling there are.
 * 
 * - *fontsize*, an integer,
 * - *fontstyle*, an ORed bit pattern of bold (1), italic (2) and underline (4),
 * i.e bold underline is "5".
 * - *fontfamily*, is a string defining the typeface to be used.
 * 
 * Drawing:
 * 
 * Most drawing is contained within a *path* element. Again, the graphic
 * primitives are very similar to that of HTML 5 canvas.
 * 
 * - *move* to attributes required decimals (x,y).
 * - *line* to attributes required decimals (x,y).
 * - *quad* to required decimals (x2,y2) via control point required decimals
 * (x1,y1).
 * - *curve* to required decimals (x3,y3), via control points required decimals
 * (x1,y1) and (x2,y2).
 * - *arc*, this doesn't follow the HTML Canvas signatures, instead it's a copy
 * of the SVG arc command. The SVG specification documentation gives the best
 * description of its behaviors. The attributes are named identically, they are
 * decimals and all required.
 * - *close* ends the current subpath and causes an automatic straight line to
 * be drawn from the current point to the initial point of the current subpath.
 * 
 * Complex drawing:
 * 
 * In addition to the graphics primitive operations there are non-primitive
 * operations. These provide an easy method to draw some basic shapes.
 * 
 * - *rect*, attributes "x", "y", "w", "h", all required decimals
 * - *roundrect*, attributes "x", "y", "w", "h", all required decimals. Also
 * "arcsize" an optional decimal attribute defining how large, the corner curves
 * are.
 * - *ellipse*, attributes "x", "y", "w", "h", all required decimals.
 * 
 * Note that these 3 shapes and all paths must be followed by either a fill,
 * stroke, or fillstroke.
 * 
 * Text:
 * 
 * *text* elements have the following attributes.
 * 
 * - "str", the text string to display, required.
 * - "x" and "y", the decimal location (x,y) of the text element, required.
 * - "align", the horizontal alignment of the text element, either "left",
 * "center" or "right". Optional, default is "left".
 * - "valign", the vertical alignment of the text element, either "top", "middle"
 * or "bottom". Optional, default is "top".
 * - "localized", 0 or 1, if 1 then the "str" actually contains a key to use to
 * fetch the value out of mxResources. Optional, default is
 * <mxStencil.defaultLocalized>.
 * - "vertical", 0 or 1, if 1 the label is rendered vertically (rotated by 90
 * degrees). Optional, default is 0.
 * - "rotation", angle in degrees (0 to 360). The angle to rotate the text by.
 * Optional, default is 0.
 * - "align-shape", 0 or 1, if 0 ignore the rotation of the shape when setting
 * the text rotation. Optional, default is 1.
 * - "flip-shape", 0 or 1, if 0 the text is not mirrored if the shape is
 * flipped. Instead, it is placed at the flipped location with mirrored
 * alignment (for unrotated text) so that it stays readable. Optional,
 * default is 1.
 *
 * If <allowEval> is true, then the text content of the this element can define
 * a function which is invoked with the shape as the only argument and returns
 * the value for the text element (ignored if the str attribute is not null).
 * 
 * Images:
 * 
 * *image* elements can either be external URLs, or data URIs, where supported
 * (not in IE 7-). Attributes are:
 * 
 * - "src", required string. Either a data URI or URL.
 * - "x", "y", required decimals. The (x,y) position of the image.
 * - "w", "h", required decimals. The width and height of the image.
 * - "flipH" and "flipV", optional 0 or 1. Whether to flip the image along the
 * horizontal/vertical axis. Default is 0 for both.
 * 
 * If <allowEval> is true, then the text content of the this element can define
 * a function which is invoked with the shape as the only argument and returns
 * the value for the image source (ignored if the src attribute is not null).
 * 
 * Sub-shapes:
 * 
 * *include-shape* allow stencils to be rendered within the current stencil by
 * referencing the sub-stencil by name. Attributes are:
 * 
 * - "name", required string. The unique shape name of the stencil.
 * - "x", "y", "w", "h", required decimals. The (x,y) position of the sub-shape
 * and its width and height.
 * 
 * Constructor: mxStencil
 * 
 * Constructs a new generic shape by setting <desc> to the given XML node and
 * invoking <parseDescription> and <parseConstraints>.
 * 
 * Parameters:
 * 
 * desc - XML node that contains the stencil description.
 */
function mxStencil(desc)
{
	this.desc = desc;
	this.parseDescription();
	this.parseConstraints();
};

/**
 * Extends mxShape.
 */
mxUtils.extend(mxStencil, mxShape);

/**
 * Variable: defaultLocalized
 * 
 * Static global variable that specifies the default value for the localized
 * attribute of the text element. Default is false.
 */
mxStencil.defaultLocalized = false;

/**
 * Function: allowEval
 * 
 * Static global switch that specifies if the use of eval is allowed for
 * evaluating text content and images. Default is false. Set this to true
 * if stencils can not contain user input.
 */
mxStencil.allowEval = false;

/**
 * Variable: desc
 *
 * Holds the XML node with the stencil description.
 */
mxStencil.prototype.desc = null;

/**
 * Variable: constraints
 * 
 * Holds an array of <mxConnectionConstraints> as defined in the shape.
 */
mxStencil.prototype.constraints = null;

/**
 * Variable: aspect
 *
 * Holds the aspect of the shape. Default is 'auto'.
 */
mxStencil.prototype.aspect = null;

/**
 * Variable: w0
 *
 * Holds the width of the shape. Default is 100.
 */
mxStencil.prototype.w0 = null;

/**
 * Variable: h0
 *
 * Holds the height of the shape. Default is 100.
 */
mxStencil.prototype.h0 = null;

/**
 * Variable: bgNodes
 *
 * Holds the XML node with the stencil description.
 */
mxStencil.prototype.bgNode = null;

/**
 * Variable: fgNodes
 *
 * Holds the XML node with the stencil description.
 */
mxStencil.prototype.fgNode = null;

/**
 * Variable: strokewidth
 *
 * Holds the strokewidth direction from the description.
 */
mxStencil.prototype.strokewidth = null;

/**
 * Function: parseDescription
 *
 * Reads <w0>, <h0>, <aspect>, <bgNodes> and <fgNodes> from <desc>.
 */
mxStencil.prototype.parseDescription = function()
{
	// LATER: Preprocess nodes for faster painting
	this.fgNode = this.desc.getElementsByTagName('foreground')[0];
	this.bgNode = this.desc.getElementsByTagName('background')[0];
	this.w0 = Number(this.desc.getAttribute('w') || 100);
	this.h0 = Number(this.desc.getAttribute('h') || 100);
	
	// Possible values for aspect are: variable and fixed where
	// variable means fill the available space and fixed means
	// use w0 and h0 to compute the aspect.
	var aspect = this.desc.getAttribute('aspect');
	this.aspect = (aspect != null) ? aspect : 'variable';
	
	// Possible values for strokewidth are all numbers and "inherit"
	// where the inherit means take the value from the style (ie. the
	// user-defined stroke-width). Note that the strokewidth is scaled
	// by the minimum scaling that is used to draw the shape (sx, sy).
	var sw = this.desc.getAttribute('strokewidth');
	this.strokewidth = (sw != null) ? sw : '1';
};

/**
 * Function: parseConstraints
 *
 * Reads the constraints from <desc> into <constraints> using
 * <parseConstraint>.
 */
mxStencil.prototype.parseConstraints = function()
{
	var conns = this.desc.getElementsByTagName('connections')[0];
	
	if (conns != null)
	{
		var tmp = mxUtils.getChildNodes(conns);
		
		if (tmp != null && tmp.length > 0)
		{
			this.constraints = [];
			
			for (var i = 0; i < tmp.length; i++)
			{
				this.constraints.push(this.parseConstraint(tmp[i]));
			}
		}
	}
};

/**
 * Function: parseConstraint
 *
 * Parses the given XML node and returns its <mxConnectionConstraint>.
 */
mxStencil.prototype.parseConstraint = function(node)
{
	var x = Number(node.getAttribute('x'));
	var y = Number(node.getAttribute('y'));
	var perimeter = node.getAttribute('perimeter') == '1';
	var name = node.getAttribute('name');
	var dx = Number(node.getAttribute('dx'));
	var dy = Number(node.getAttribute('dy'));

	return new mxConnectionConstraint(new mxPoint(x, y), perimeter, name,
		(isFinite(dx)) ? dx : 0, (isFinite(dy)) ? dy : 0);
};

/**
 * Function: evaluateTextAttribute
 * 
 * Gets the given attribute as a text. The return value from <evaluateAttribute>
 * is used as a key to <mxResources.get> if the localized attribute in the text
 * node is 1 or if <defaultLocalized> is true.
 */
mxStencil.prototype.evaluateTextAttribute = function(node, attribute, shape)
{
	var result = this.evaluateAttribute(node, attribute, shape);
	var loc = node.getAttribute('localized');
	
	if ((mxStencil.defaultLocalized && loc == null) || loc == '1')
	{
		result = mxResources.get(result);
	}

	return result;
};

/**
 * Function: evaluateAttribute
 *
 * Gets the attribute for the given name from the given node. If the attribute
 * does not exist then the text content of the node is evaluated and if it is
 * a function it is invoked with <shape> as the only argument and the return
 * value is used as the attribute value to be returned.
 */
mxStencil.prototype.evaluateAttribute = function(node, attribute, shape)
{
	var result = node.getAttribute(attribute);
	
	if (result == null)
	{
		var text = mxUtils.getTextContent(node);
		
		if (text != null && mxStencil.allowEval)
		{
			var funct = mxUtils.eval(text);
			
			if (typeof(funct) == 'function')
			{
				result = funct(shape);
			}
		}
	}
	
	return result;
};

/**
 * Function: drawShape
 *
 * Draws this stencil inside the given bounds.
 */
mxStencil.prototype.drawShape = function(canvas, shape, x, y, w, h, graph)
{
	graph = (graph != null) ? graph : ((shape != null &&
		shape.state != null) ? shape.state.view.graph : null);
	var stack = canvas.states.slice();
	
	// TODO: Internal structure (array of special structs?), relative and absolute
	// coordinates (eg. note shape, process vs star, actor etc.), text rendering
	// and non-proportional scaling, how to implement pluggable edge shapes
	// (start, segment, end blocks), pluggable markers, how to implement
	// swimlanes (title area) with this API, add icon, horizontal/vertical
	// label, indicator for all shapes, rotation
	var direction = mxUtils.getValue(shape.style, mxConstants.STYLE_DIRECTION, null);
	var aspect = this.computeAspect(shape.style, x, y, w, h, direction);
	var minScale = Math.min(aspect.width, aspect.height);
	var sw = (this.strokewidth == 'inherit') ?
			Number(mxUtils.getNumber(shape.style, mxConstants.STYLE_STROKEWIDTH, 1)) :
			Number(this.strokewidth) * minScale;
	canvas.setStrokeWidth(sw);

	// Draws a transparent rectangle for catching events
	if (shape.style != null && mxUtils.getValue(shape.style, mxConstants.STYLE_POINTER_EVENTS, '0') == '1')
	{
		canvas.setStrokeColor(mxConstants.NONE);
		canvas.rect(x, y, w, h);
		canvas.stroke();
		canvas.setStrokeColor(shape.stroke);
	}

	this.drawChildren(canvas, shape, x, y, w, h, this.bgNode, aspect, false, true, graph);
	this.drawChildren(canvas, shape, x, y, w, h, this.fgNode, aspect, true,
		!shape.outline || shape.style == null || mxUtils.getValue(
		shape.style, mxConstants.STYLE_BACKGROUND_OUTLINE, 0) == 0, graph);
	
	// Restores stack for unequal count of save/restore calls
	if (canvas.states.length != stack.length)
	{
		canvas.states = stack;
	}
};

/**
 * Function: drawChildren
 *
 * Draws this stencil inside the given bounds.
 */
mxStencil.prototype.drawChildren = function(canvas, shape, x, y, w, h, node, aspect, disableShadow, paint, graph)
{
	if (node != null && w > 0 && h > 0)
	{
		var tmp = node.firstChild;
		
		while (tmp != null)
		{
			if (tmp.nodeType == mxConstants.NODETYPE_ELEMENT)
			{
				this.drawNode(canvas, shape, tmp, aspect, disableShadow, paint, graph);
			}
			
			tmp = tmp.nextSibling;
		}
	}
};

/**
 * Function: computeAspect
 *
 * Returns a rectangle that contains the offset in x and y and the horizontal
 * and vertical scale in width and height used to draw this shape inside the
 * given <mxRectangle>.
 * 
 * Parameters:
 * 
 * shape - <mxShape> to be drawn.
 * bounds - <mxRectangle> that should contain the stencil.
 * direction - Optional direction of the shape to be darwn.
 */
mxStencil.prototype.computeAspect = function(shape, x, y, w, h, direction)
{
	var x0 = x;
	var y0 = y;
	var sx = w / this.w0;
	var sy = h / this.h0;
	
	var inverse = (direction == mxConstants.DIRECTION_NORTH || direction == mxConstants.DIRECTION_SOUTH);

	if (inverse)
	{
		sy = w / this.h0;
		sx = h / this.w0;
		
		var delta = (w - h) / 2;

		x0 += delta;
		y0 -= delta;
	}

	if (this.aspect == 'fixed')
	{
		sy = Math.min(sx, sy);
		sx = sy;
		
		// Centers the shape inside the available space
		if (inverse)
		{
			x0 += (h - this.w0 * sx) / 2;
			y0 += (w - this.h0 * sy) / 2;
		}
		else
		{
			x0 += (w - this.w0 * sx) / 2;
			y0 += (h - this.h0 * sy) / 2;
		}
	}

	return new mxRectangle(x0, y0, sx, sy);
};

/**
 * Function: parseColor
 *
 * Returns the color for given value.
 */
mxStencil.prototype.parseColor = function(canvas, shape, node, value, graph)
{
	if (value == 'stroke')
	{
		value = shape.stroke;
	}
	else if (value == 'fill')
	{
		value = shape.fill;
	}
	else if (value == 'font' && shape.style != null)
	{
		value = mxUtils.getValue(shape.style,
			mxConstants.STYLE_FONTCOLOR, 'black');
	}
	else if (shape.style != null && !mxUtils.isValidColor(value))
	{
		value = this.getColorValue(shape, node, value, graph);
		
		if (value == 'default')
		{
			value = this.getDefaultColorValue(node, graph);
		}
	}

	return value;
};

/**
 * Function: getStyleWithNone
 * 
 * Returns the given style including 'none' values.
 */
mxStencil.prototype.getStyleWithNone = function(shape, key, graph)
{
	if (shape != null && shape.state != null &&
		this.cachedCellStyle != shape.state.cell.style ||
		this.cachedUnresolvedStyle == null)
	{
		this.cachedCellStyle = shape.state.cell.style;
		this.cachedUnresolvedStyle = graph.getCellStyle(
			shape.state.cell, false);
	}

	return this.cachedUnresolvedStyle != null ?
		this.cachedUnresolvedStyle[key] : null;
};

/**
 * Function: getColorValue
 * 
 * Returns the value for the given color node. If the value in the default
 * attribute is 'none', then 'default' is returned and is not replaced.
 */
mxStencil.prototype.getColorValue = function(shape, node, value, graph)
{
	var defaultValue = node.getAttribute('default');
	var result = mxUtils.getValue(shape.style, value);

	if (result == null && graph != null)
	{
		var temp = this.getStyleWithNone(shape, value, graph);
		result = (defaultValue == null || temp != null) ?
			temp : defaultValue;
	}
	else if (result == 'default' && defaultValue != null &&
		defaultValue != mxConstants.NONE)
	{
		result = defaultValue;
	}
	
	return result;
};

/**
 * Function: drawNode
 *
 * Draws this stencil inside the given bounds.
 */
mxStencil.prototype.getDefaultColorValue = function(node, graph)
{
	var result = '#ffffff';

	if (graph != null)
	{
		if (node.nodeName == 'fillcolor')
		{
			result = graph.shapeBackgroundColor;
		}
		else
		{
			result = graph.shapeForegroundColor;
		}
	}
	
	return result;
};

/**
 * Function: drawNode
 *
 * Draws this stencil inside the given bounds.
 */
mxStencil.prototype.drawNode = function(canvas, shape, node, aspect, disableShadow, paint, graph)
{
	var name = node.nodeName;
	var x0 = aspect.x;
	var y0 = aspect.y;
	var sx = aspect.width;
	var sy = aspect.height;
	var minScale = Math.min(sx, sy);
	
	if (name == 'save')
	{
		canvas.save();
	}
	else if (name == 'restore')
	{
		canvas.restore();
	}
	else if (paint)
	{
		if (name == 'path')
		{
			canvas.begin();
			
			var parseRegularly = true;
			
			if (node.getAttribute('rounded') == '1')
			{
				parseRegularly = false;
				
				var arcSize = Number(node.getAttribute('arcSize'));
				var pointCount = 0;
				var segs = [];
				
				// Renders the elements inside the given path
				var childNode = node.firstChild;
				
				while (childNode != null)
				{
					if (childNode.nodeType == mxConstants.NODETYPE_ELEMENT)
					{
						var childName = childNode.nodeName;
						
						if (childName == 'move' || childName == 'line')
						{
							if (childName == 'move' || segs.length == 0)
							{
								segs.push([]);
							}
							
							segs[segs.length - 1].push(new mxPoint(x0 + Number(childNode.getAttribute('x')) * sx,
								y0 + Number(childNode.getAttribute('y')) * sy));
							pointCount++;
						}
						else
						{
							//We only support move and line for rounded corners
							parseRegularly = true;
							break;
						}
					}
					
					childNode = childNode.nextSibling;
				}

				if (!parseRegularly && pointCount > 0)
				{
					for (var i = 0; i < segs.length; i++)
					{
						var close = false, ps = segs[i][0], pe = segs[i][segs[i].length - 1];
						
						if (ps.x == pe.x && ps.y == pe.y) 
						{
							segs[i].pop();
							close = true;
						}
						
						this.addPoints(canvas, segs[i], true, arcSize, close);
					}
				}
				else
				{
					parseRegularly = true;
				}
			}
			
			if (parseRegularly)
			{
				// Renders the elements inside the given path
				var childNode = node.firstChild;
				
				while (childNode != null)
				{
					if (childNode.nodeType == mxConstants.NODETYPE_ELEMENT)
					{
						this.drawNode(canvas, shape, childNode, aspect, disableShadow, paint, graph);
					}
					
					childNode = childNode.nextSibling;
				}
			}
		}
		else if (name == 'close')
		{
			canvas.close();
		}
		else if (name == 'move')
		{
			canvas.moveTo(x0 + Number(node.getAttribute('x')) * sx, y0 + Number(node.getAttribute('y')) * sy);
		}
		else if (name == 'line')
		{
			canvas.lineTo(x0 + Number(node.getAttribute('x')) * sx, y0 + Number(node.getAttribute('y')) * sy);
		}
		else if (name == 'quad')
		{
			canvas.quadTo(x0 + Number(node.getAttribute('x1')) * sx,
					y0 + Number(node.getAttribute('y1')) * sy,
					x0 + Number(node.getAttribute('x2')) * sx,
					y0 + Number(node.getAttribute('y2')) * sy);
		}
		else if (name == 'curve')
		{
			canvas.curveTo(x0 + Number(node.getAttribute('x1')) * sx,
					y0 + Number(node.getAttribute('y1')) * sy,
					x0 + Number(node.getAttribute('x2')) * sx,
					y0 + Number(node.getAttribute('y2')) * sy,
					x0 + Number(node.getAttribute('x3')) * sx,
					y0 + Number(node.getAttribute('y3')) * sy);
		}
		else if (name == 'arc')
		{
			canvas.arcTo(Number(node.getAttribute('rx')) * sx,
					Number(node.getAttribute('ry')) * sy,
					Number(node.getAttribute('x-axis-rotation')),
					Number(node.getAttribute('large-arc-flag')),
					Number(node.getAttribute('sweep-flag')),
					x0 + Number(node.getAttribute('x')) * sx,
					y0 + Number(node.getAttribute('y')) * sy);
		}
		else if (name == 'rect')
		{
			canvas.rect(x0 + Number(node.getAttribute('x')) * sx,
					y0 + Number(node.getAttribute('y')) * sy,
					Number(node.getAttribute('w')) * sx,
					Number(node.getAttribute('h')) * sy);
		}
		else if (name == 'roundrect')
		{
			var arcsize = Number(node.getAttribute('arcsize'));
	
			if (arcsize == 0)
			{
				arcsize = mxConstants.RECTANGLE_ROUNDING_FACTOR * 100;
			}
			
			var w = Number(node.getAttribute('w')) * sx;
			var h = Number(node.getAttribute('h')) * sy;
			var factor = Number(arcsize) / 100;
			var r = Math.min(w * factor, h * factor);
			
			canvas.roundrect(x0 + Number(node.getAttribute('x')) * sx,
					y0 + Number(node.getAttribute('y')) * sy,
					w, h, r, r);
		}
		else if (name == 'ellipse')
		{
			canvas.ellipse(x0 + Number(node.getAttribute('x')) * sx,
				y0 + Number(node.getAttribute('y')) * sy,
				Number(node.getAttribute('w')) * sx,
				Number(node.getAttribute('h')) * sy);
		}
		else if (name == 'image')
		{
			if (!shape.outline)
			{
				var src = this.evaluateAttribute(node, 'src', shape);
				
				canvas.image(x0 + Number(node.getAttribute('x')) * sx,
					y0 + Number(node.getAttribute('y')) * sy,
					Number(node.getAttribute('w')) * sx,
					Number(node.getAttribute('h')) * sy,
					src, false, node.getAttribute('flipH') == '1',
					node.getAttribute('flipV') == '1');
			}
		}
		else if (name == 'text')
		{
			if (!shape.outline)
			{
				var str = this.evaluateTextAttribute(node, 'str', shape);
				var rotation = node.getAttribute('vertical') == '1' ? -90 : 0;
				var tx = x0 + Number(node.getAttribute('x')) * sx;
				var ty = y0 + Number(node.getAttribute('y')) * sy;
				var align = node.getAttribute('align') || 'left';
				var valign = node.getAttribute('valign') || 'top';

				// Optionally undoes the flip of the shape for the text so
				// that it stays readable (not mirrored) in flipped shapes
				var unflip = node.getAttribute('flip-shape') == '0';
				var unflipH = unflip && shape.flipH;
				var unflipV = unflip && shape.flipV;

				if (node.getAttribute('align-shape') == '0')
				{
					var dr = shape.rotation;

					// Depends on flipping
					var flipH = mxUtils.getValue(shape.style, mxConstants.STYLE_FLIPH, 0) == 1;
					var flipV = mxUtils.getValue(shape.style, mxConstants.STYLE_FLIPV, 0) == 1;

					if (unflipH || unflipV)
					{
						rotation -= dr;
					}
					else if (flipH && flipV)
					{
						rotation -= dr;
					}
					else if (flipH || flipV)
					{
						rotation += dr;
					}
					else
					{
						rotation -= dr;
					}
				}

				rotation -= node.getAttribute('rotation');

				if (unflipH || unflipV)
				{
					// Mirrors the alignment so that the text occupies the
					// area of the flipped text (only for unrotated text)
					if (rotation == 0)
					{
						if (unflipH)
						{
							align = (align == 'left') ? 'right' :
								((align == 'right') ? 'left' : align);
						}

						if (unflipV)
						{
							valign = (valign == 'top') ? 'bottom' :
								((valign == 'bottom') ? 'top' : valign);
						}
					}

					canvas.save();
					canvas.rotate(0, unflipH, unflipV, tx, ty);
				}

				canvas.text(tx, ty, 0, 0, str, align, valign,
					false, '', null, false, rotation);

				if (unflipH || unflipV)
				{
					canvas.restore();
				}
			}
		}
		else if (name == 'include-shape')
		{
			var stencil = mxStencilRegistry.getStencil(node.getAttribute('name'));
			
			if (stencil != null)
			{
				var x = x0 + Number(node.getAttribute('x')) * sx;
				var y = y0 + Number(node.getAttribute('y')) * sy;
				var w = Number(node.getAttribute('w')) * sx;
				var h = Number(node.getAttribute('h')) * sy;
				
				stencil.drawShape(canvas, shape, x, y, w, h, graph);
			}
		}
		else if (name == 'fillstroke')
		{
			canvas.fillAndStroke();
		}
		else if (name == 'fill')
		{
			canvas.fill();
		}
		else if (name == 'stroke')
		{
			canvas.stroke();
		}
		else if (name == 'strokewidth')
		{
			var s = (node.getAttribute('fixed') == '1') ? 1 : minScale;
			canvas.setStrokeWidth(Number(node.getAttribute('width')) * s);
		}
		else if (name == 'dashed')
		{
			canvas.setDashed(node.getAttribute('dashed') == '1');
		}
		else if (name == 'dashpattern')
		{
			var value = node.getAttribute('pattern');
			
			if (value != null)
			{
				var tmp = value.split(' ');
				var pat = [];
				
				for (var i = 0; i < tmp.length; i++)
				{
					if (tmp[i].length > 0)
					{
						pat.push(Number(tmp[i]) * minScale);
					}
				}
				
				value = pat.join(' ');
				canvas.setDashPattern(value);
			}
		}
		else if (name == 'strokecolor')
		{
			canvas.setStrokeColor(this.parseColor(canvas, shape,
				node, node.getAttribute('color'), graph));
		}
		else if (name == 'linecap')
		{
			canvas.setLineCap(node.getAttribute('cap'));
		}
		else if (name == 'linejoin')
		{
			canvas.setLineJoin(node.getAttribute('join'));
		}
		else if (name == 'miterlimit')
		{
			canvas.setMiterLimit(Number(node.getAttribute('limit')));
		}
		else if (name == 'fillcolor')
		{
			canvas.setFillColor(this.parseColor(canvas, shape,
				node, node.getAttribute('color'), graph));
		}
		else if (name == 'alpha')
		{
			canvas.setAlpha(node.getAttribute('alpha'));
		}
		else if (name == 'fillalpha')
		{
			canvas.setAlpha(node.getAttribute('alpha'));
		}
		else if (name == 'strokealpha')
		{
			canvas.setAlpha(node.getAttribute('alpha'));
		}
		else if (name == 'fontcolor')
		{
			canvas.setFontColor(this.parseColor(canvas, shape,
				node, node.getAttribute('color'), graph));
		}
		else if (name == 'fontstyle')
		{
			canvas.setFontStyle(node.getAttribute('style'));
		}
		else if (name == 'fontfamily')
		{
			canvas.setFontFamily(node.getAttribute('family'));
		}
		else if (name == 'fontsize')
		{
			canvas.setFontSize(Number(node.getAttribute('size')) * minScale);
		}
		
		if (disableShadow && (name == 'fillstroke' || name == 'fill' || name == 'stroke'))
		{
			disableShadow = false;
			canvas.setShadow(false);
		}
	}
};

;
// ---- mxgraph/src/shape/mxStencilRegistry.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 * 
 * Code to add stencils.
 * 
 * (code)
 * var req = mxUtils.load('test/stencils.xml');
 * var root = req.getDocumentElement();
 * var shape = root.firstChild;
 * 
 * while (shape != null)
 * {
 * 	 if (shape.nodeType == mxConstants.NODETYPE_ELEMENT)
 *   {
 *     mxStencilRegistry.addStencil(shape.getAttribute('name'), new mxStencil(shape));
 *   }
 *   
 *   shape = shape.nextSibling;
 * }
 * (end)
 */
var mxStencilRegistry =
{
	/**
	 * Class: mxStencilRegistry
	 *
	 * A singleton class that provides a registry for stencils and the methods
	 * for painting those stencils onto a canvas or into a DOM. The stencils
	 * map has no prototype so that stencil names from untrusted cell styles
	 * or library files cannot resolve or overwrite inherited members of
	 * Object.prototype (eg. __proto__ or constructor).
	 */
	stencils: Object.create(null),
	
	/**
	 * Function: addStencil
	 * 
	 * Adds the given <mxStencil>.
	 */
	addStencil: function(name, stencil)
	{
		mxStencilRegistry.stencils[name] = stencil;
	},
	
	/**
	 * Function: getStencil
	 * 
	 * Returns the <mxStencil> for the given name.
	 */
	getStencil: function(name)
	{
		return mxStencilRegistry.stencils[name];
	}

};

;
// ---- mxgraph/src/shape/mxMarker.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
var mxMarker =
{
	/**
	 * Class: mxMarker
	 * 
	 * A static class that implements all markers for SVG using a
	 * registry. NOTE: The signatures in this class will change.
	 * 
	 * Variable: markers
	 *
	 * Maps from markers names to functions to paint the markers. The map has
	 * no prototype so that marker names from untrusted cell styles cannot
	 * resolve inherited members of Object.prototype (eg. __proto__).
	 */
	markers: Object.create(null),
	
	/**
	 * Function: addMarker
	 * 
	 * Adds a factory method that updates a given endpoint and returns a
	 * function to paint the marker onto the given canvas.
	 */
	addMarker: function(type, funct)
	{
		mxMarker.markers[type] = funct;
	},
	
	/**
	 * Function: createMarker
	 * 
	 * Returns a function to paint the given marker.
	 */
	createMarker: function(canvas, shape, type, pe, unitX, unitY, size, source, sw, filled)
	{
		var funct = mxMarker.markers[type];
		
		return (funct != null) ? funct(canvas, shape, type, pe, unitX, unitY, size, source, sw, filled) : null;
	}

};

/**
 * Adds the classic and block marker factory method.
 */
(function()
{
	function createArrow(widthFactor)
	{
		widthFactor = (widthFactor != null) ? widthFactor : 2;
		
		return function(canvas, shape, type, pe, unitX, unitY, size, source, sw, filled)
		{
			// The angle of the forward facing arrow sides against the x axis is
			// 26.565 degrees, 1/sin(26.565) = 2.236 / 2 = 1.118 ( / 2 allows for
			// only half the strokewidth is processed ).
			var endOffsetX = unitX * sw * 1.118;
			var endOffsetY = unitY * sw * 1.118;
			
			unitX = unitX * (size + sw);
			unitY = unitY * (size + sw);
	
			var pt = pe.clone();
			pt.x -= endOffsetX;
			pt.y -= endOffsetY;
			
			var f = (type != mxConstants.ARROW_CLASSIC && type != mxConstants.ARROW_CLASSIC_THIN) ? 1 : 3 / 4;
			pe.x += -unitX * f - endOffsetX;
			pe.y += -unitY * f - endOffsetY;
			
			return function()
			{
				canvas.begin();
				canvas.moveTo(pt.x, pt.y);
				canvas.lineTo(pt.x - unitX - unitY / widthFactor, pt.y - unitY + unitX / widthFactor);
			
				if (type == mxConstants.ARROW_CLASSIC || type == mxConstants.ARROW_CLASSIC_THIN)
				{
					canvas.lineTo(pt.x - unitX * 3 / 4, pt.y - unitY * 3 / 4);
				}
			
				canvas.lineTo(pt.x + unitY / widthFactor - unitX, pt.y - unitY - unitX / widthFactor);
				canvas.close();
	
				if (filled)
				{
					canvas.fillAndStroke();
				}
				else
				{
					canvas.stroke();
				}
			};
		}
	};
	
	mxMarker.addMarker('classic', createArrow(2));
	mxMarker.addMarker('classicThin', createArrow(3));
	mxMarker.addMarker('block', createArrow(2));
	mxMarker.addMarker('blockThin', createArrow(3));
	
	function createOpenArrow(widthFactor)
	{
		widthFactor = (widthFactor != null) ? widthFactor : 2;
		
		return function(canvas, shape, type, pe, unitX, unitY, size, source, sw, filled)
		{
			// The angle of the forward facing arrow sides against the x axis is
			// 26.565 degrees, 1/sin(26.565) = 2.236 / 2 = 1.118 ( / 2 allows for
			// only half the strokewidth is processed ).
			var endOffsetX = unitX * sw * 1.118;
			var endOffsetY = unitY * sw * 1.118;
			
			unitX = unitX * (size + sw);
			unitY = unitY * (size + sw);
			
			var pt = pe.clone();
			pt.x -= endOffsetX;
			pt.y -= endOffsetY;
			
			pe.x += -endOffsetX * 2;
			pe.y += -endOffsetY * 2;

			return function()
			{
				canvas.begin();
				canvas.moveTo(pt.x - unitX - unitY / widthFactor, pt.y - unitY + unitX / widthFactor);
				canvas.lineTo(pt.x, pt.y);
				canvas.lineTo(pt.x + unitY / widthFactor - unitX, pt.y - unitY - unitX / widthFactor);
				canvas.stroke();
			};
		}
	};
	
	mxMarker.addMarker('open', createOpenArrow(2));
	mxMarker.addMarker('openThin', createOpenArrow(3));
	
	mxMarker.addMarker('oval', function(canvas, shape, type, pe, unitX, unitY, size, source, sw, filled)
	{
		var a = size / 2;
		
		var pt = pe.clone();
		pe.x -= unitX * a;
		pe.y -= unitY * a;

		return function()
		{
			canvas.ellipse(pt.x - a, pt.y - a, size, size);
						
			if (filled)
			{
				canvas.fillAndStroke();
			}
			else
			{
				canvas.stroke();
			}
		};
	});

	mxMarker.addMarker('baseDash', function(canvas, shape, type, pe, unitX, unitY, size, source, sw, filled)
	{
		var nx = unitX * (size + sw + 1);
		var ny = unitY * (size + sw + 1);
	
		return function()
		{
			canvas.begin();
			canvas.moveTo(pe.x - ny / 2, pe.y + nx / 2);
			canvas.lineTo(pe.x + ny / 2, pe.y - nx / 2);
			canvas.stroke();
		};

	});

	mxMarker.addMarker('doubleBlock', function(canvas, shape, type, pe, unitX, unitY, size, source, sw, filled)
	{
		var widthFactor = 2;
		
		var endOffsetX = unitX * sw * 1.118;
		var endOffsetY = unitY * sw * 1.118;
		
		unitX = unitX * (size + sw);
		unitY = unitY * (size + sw);

		var pt = pe.clone();
		pt.x -= endOffsetX;
		pt.y -= endOffsetY;
		
		var f = (type != mxConstants.ARROW_CLASSIC && type != mxConstants.ARROW_CLASSIC_THIN) ? 1 : 3 / 4;
		pe.x += -unitX * f * 2 - endOffsetX;
		pe.y += -unitY * f * 2 - endOffsetY;
		
		return function()
		{
			canvas.begin();
			canvas.moveTo(pt.x, pt.y);
			canvas.lineTo(pt.x - unitX - unitY / widthFactor, pt.y - unitY + unitX / widthFactor);
			canvas.lineTo(pt.x + unitY / widthFactor - unitX, pt.y - unitY - unitX / widthFactor);
			canvas.close();
			canvas.moveTo(pt.x - unitX, pt.y - unitY);
			canvas.lineTo(pt.x - 2 * unitX - 0.5 * unitY, pt.y + 0.5 * unitX - 2 * unitY);
			canvas.lineTo(pt.x - 2 * unitX + 0.5 * unitY, pt.y - 0.5 * unitX - 2 * unitY);
			canvas.close();

			if (filled)
			{
				canvas.fillAndStroke();
			}
			else
			{
				canvas.stroke();
			}
		};
	});		

	function diamond(canvas, shape, type, pe, unitX, unitY, size, source, sw, filled)
	{
		// The angle of the forward facing arrow sides against the x axis is
		// 45 degrees, 1/sin(45) = 1.4142 / 2 = 0.7071 ( / 2 allows for
		// only half the strokewidth is processed ). Or 0.9862 for thin diamond.
		// Note these values and the tk variable below are dependent, update
		// both together (saves trig hard coding it).
		var swFactor = (type == mxConstants.ARROW_DIAMOND) ?  0.7071 : 0.9862;
		var endOffsetX = unitX * sw * swFactor;
		var endOffsetY = unitY * sw * swFactor;
		
		unitX = unitX * (size + sw);
		unitY = unitY * (size + sw);
		
		var pt = pe.clone();
		pt.x -= endOffsetX;
		pt.y -= endOffsetY;
		
		pe.x += -unitX - endOffsetX;
		pe.y += -unitY - endOffsetY;
		
		// thickness factor for diamond
		var tk = ((type == mxConstants.ARROW_DIAMOND) ?  2 : 3.4);
		
		return function()
		{
			canvas.begin();
			canvas.moveTo(pt.x, pt.y);
			canvas.lineTo(pt.x - unitX / 2 - unitY / tk, pt.y + unitX / tk - unitY / 2);
			canvas.lineTo(pt.x - unitX, pt.y - unitY);
			canvas.lineTo(pt.x - unitX / 2 + unitY / tk, pt.y - unitY / 2 - unitX / tk);
			canvas.close();
			
			if (filled)
			{
				canvas.fillAndStroke();
			}
			else
			{
				canvas.stroke();
			}
		};
	};

	mxMarker.addMarker('diamond', diamond);
	mxMarker.addMarker('diamondThin', diamond);

	mxMarker.addMarker('manyOptional', function(c, shape, type, pe, unitX, unitY, size, source, sw, filled)
	{
		var nx = unitX * (size + sw + 1);
		var ny = unitY * (size + sw + 1);
		var a = size / 2;
		var px = pe.x;
		var py = pe.y;
		
		pe.x -= 2 * nx - unitX * sw / 2;
		pe.y -= 2 * ny - unitY * sw / 2;
	
		return function()
		{
			c.begin();
			c.ellipse(px - 1.5 * nx - a, py - 1.5 * ny - a, 2 * a, 2 * a);
			filled ? c.fillAndStroke() : c.stroke(); 
		
			c.begin();
			c.moveTo(px, py);
			c.lineTo(px - nx, py - ny);
			
			c.moveTo(px + ny / 2, py - nx / 2);
			c.lineTo(px - nx, py - ny);
			c.lineTo(px - ny / 2, py + nx / 2);
	
			c.stroke();
		};
	});
})();

;
// ---- mxgraph/src/shape/mxArrow.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxArrow
 *
 * Extends <mxShape> to implement an arrow shape. (The shape
 * is used to represent edges, not vertices.)
 * This shape is registered under <mxConstants.SHAPE_ARROW>
 * in <mxCellRenderer>.
 * 
 * Constructor: mxArrow
 *
 * Constructs a new arrow shape.
 * 
 * Parameters:
 * 
 * points - Array of <mxPoints> that define the points. This is stored in
 * <mxShape.points>.
 * fill - String that defines the fill color. This is stored in <fill>.
 * stroke - String that defines the stroke color. This is stored in <stroke>.
 * strokewidth - Optional integer that defines the stroke width. Default is
 * 1. This is stored in <strokewidth>.
 * arrowWidth - Optional integer that defines the arrow width. Default is
 * <mxConstants.ARROW_WIDTH>. This is stored in <arrowWidth>.
 * spacing - Optional integer that defines the spacing between the arrow shape
 * and its endpoints. Default is <mxConstants.ARROW_SPACING>. This is stored in
 * <spacing>.
 * endSize - Optional integer that defines the size of the arrowhead. Default
 * is <mxConstants.ARROW_SIZE>. This is stored in <endSize>.
 */
function mxArrow(points, fill, stroke, strokewidth, arrowWidth, spacing, endSize)
{
	mxShape.call(this);
	this.points = points;
	this.fill = fill;
	this.stroke = stroke;
	this.strokewidth = (strokewidth != null) ? strokewidth : 1;
	this.arrowWidth = (arrowWidth != null) ? arrowWidth : mxConstants.ARROW_WIDTH;
	this.spacing = (spacing != null) ? spacing : mxConstants.ARROW_SPACING;
	this.endSize = (endSize != null) ? endSize : mxConstants.ARROW_SIZE;
};

/**
 * Extends mxShape.
 */
mxUtils.extend(mxArrow, mxShape);

/**
 * Function: augmentBoundingBox
 *
 * Augments the bounding box with the edge width and markers.
 */
mxArrow.prototype.augmentBoundingBox = function(bbox)
{
	mxShape.prototype.augmentBoundingBox.apply(this, arguments);
	
	var w = Math.max(this.arrowWidth, this.endSize);
	bbox.grow((w / 2 + this.strokewidth) * this.scale);
};

/**
 * Function: paintEdgeShape
 * 
 * Paints the line shape.
 */
mxArrow.prototype.paintEdgeShape = function(c, pts)
{
	// Geometry of arrow
	var spacing =  mxConstants.ARROW_SPACING;
	var width = mxConstants.ARROW_WIDTH;
	var arrow = mxConstants.ARROW_SIZE;

	// Base vector (between end points)
	var p0 = pts[0];
	var pe = pts[pts.length - 1];
	var dx = pe.x - p0.x;
	var dy = pe.y - p0.y;
	var dist = Math.sqrt(dx * dx + dy * dy);
	var length = dist - 2 * spacing - arrow;
	
	// Computes the norm and the inverse norm
	var nx = dx / dist;
	var ny = dy / dist;
	var basex = length * nx;
	var basey = length * ny;
	var floorx = width * ny/3;
	var floory = -width * nx/3;
	
	// Computes points
	var p0x = p0.x - floorx / 2 + spacing * nx;
	var p0y = p0.y - floory / 2 + spacing * ny;
	var p1x = p0x + floorx;
	var p1y = p0y + floory;
	var p2x = p1x + basex;
	var p2y = p1y + basey;
	var p3x = p2x + floorx;
	var p3y = p2y + floory;
	// p4 not necessary
	var p5x = p3x - 3 * floorx;
	var p5y = p3y - 3 * floory;
	
	c.begin();
	c.moveTo(p0x, p0y);
	c.lineTo(p1x, p1y);
	c.lineTo(p2x, p2y);
	c.lineTo(p3x, p3y);
	c.lineTo(pe.x - spacing * nx, pe.y - spacing * ny);
	c.lineTo(p5x, p5y);
	c.lineTo(p5x + floorx, p5y + floory);
	c.close();

	c.fillAndStroke();
};

;
// ---- mxgraph/src/shape/mxArrowConnector.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxArrowConnector
 *
 * Extends <mxShape> to implement an new rounded arrow shape with support for
 * waypoints and double arrows. (The shape is used to represent edges, not
 * vertices.) This shape is registered under <mxConstants.SHAPE_ARROW_CONNECTOR>
 * in <mxCellRenderer>.
 * 
 * Constructor: mxArrowConnector
 *
 * Constructs a new arrow shape.
 * 
 * Parameters:
 * 
 * points - Array of <mxPoints> that define the points. This is stored in
 * <mxShape.points>.
 * fill - String that defines the fill color. This is stored in <fill>.
 * stroke - String that defines the stroke color. This is stored in <stroke>.
 * strokewidth - Optional integer that defines the stroke width. Default is
 * 1. This is stored in <strokewidth>.
 * arrowWidth - Optional integer that defines the arrow width. Default is
 * <mxConstants.ARROW_WIDTH>. This is stored in <arrowWidth>.
 * spacing - Optional integer that defines the spacing between the arrow shape
 * and its endpoints. Default is <mxConstants.ARROW_SPACING>. This is stored in
 * <spacing>.
 * endSize - Optional integer that defines the size of the arrowhead. Default
 * is <mxConstants.ARROW_SIZE>. This is stored in <endSize>.
 */
function mxArrowConnector(points, fill, stroke, strokewidth, arrowWidth, spacing, endSize)
{
	mxShape.call(this);
	this.points = points;
	this.fill = fill;
	this.stroke = stroke;
	this.strokewidth = (strokewidth != null) ? strokewidth : 1;
	this.arrowWidth = (arrowWidth != null) ? arrowWidth : mxConstants.ARROW_WIDTH;
	this.arrowSpacing = (spacing != null) ? spacing : mxConstants.ARROW_SPACING;
	this.startSize = mxConstants.ARROW_SIZE / 5;
	this.endSize = mxConstants.ARROW_SIZE / 5;
};

/**
 * Extends mxShape.
 */
mxUtils.extend(mxArrowConnector, mxShape);

/**
 * Variable: useSvgBoundingBox
 * 
 * Allows to use the SVG bounding box in SVG. Default is false for performance
 * reasons.
 */
mxArrowConnector.prototype.useSvgBoundingBox = true;

/**
 * Function: isRoundable
 * 
 * Hook for subclassers.
 */
mxArrowConnector.prototype.isRoundable = function()
{
	return true;
};

/**
 * Variable: resetStyles
 * 
 * Overrides mxShape to reset spacing.
 */
mxArrowConnector.prototype.resetStyles = function()
{
	mxShape.prototype.resetStyles.apply(this, arguments);
	
	this.arrowSpacing = mxConstants.ARROW_SPACING;
};

/**
 * Overrides apply to get smooth transition from default start- and endsize.
 */
mxArrowConnector.prototype.apply = function(state)
{
	mxShape.prototype.apply.apply(this, arguments);

	if (this.style != null)
	{
		this.startSize = mxUtils.getNumber(this.style, mxConstants.STYLE_STARTSIZE, mxConstants.ARROW_SIZE / 5) * 3;
		this.endSize = mxUtils.getNumber(this.style, mxConstants.STYLE_ENDSIZE, mxConstants.ARROW_SIZE / 5) * 3;
	}
};

/**
 * Function: augmentBoundingBox
 *
 * Augments the bounding box with the edge width and markers.
 */
mxArrowConnector.prototype.augmentBoundingBox = function(bbox)
{
	mxShape.prototype.augmentBoundingBox.apply(this, arguments);
	
	var w = this.getEdgeWidth();
	
	if (this.isMarkerStart())
	{
		w = Math.max(w, this.getStartArrowWidth());
	}
	
	if (this.isMarkerEnd())
	{
		w = Math.max(w, this.getEndArrowWidth());
	}
	
	bbox.grow((w / 2 + this.strokewidth) * this.scale);
};

/**
 * Function: paintEdgeShape
 * 
 * Paints the line shape.
 */
mxArrowConnector.prototype.paintEdgeShape = function(c, pts)
{
	// Approximates the curve with a fine polyline so that the outline is
	// computed with the straight segment logic below
	var isCurved = this.isCurved() && pts.length > 2;

	if (isCurved)
	{
		pts = this.getCurvePoints(pts);
	}

	// Geometry of arrow
	var strokeWidth = this.strokewidth;
	
	if (this.outline)
	{
		strokeWidth = Math.max(1, mxUtils.getNumber(this.style, mxConstants.STYLE_STROKEWIDTH, this.strokewidth));
	}
	
	var startWidth = this.getStartArrowWidth() + strokeWidth;
	var endWidth = this.getEndArrowWidth() + strokeWidth;
	var edgeWidth = this.outline ? this.getEdgeWidth() + strokeWidth : this.getEdgeWidth();
	var openEnded = this.isOpenEnded();
	var markerStart = this.isMarkerStart();
	var markerEnd = this.isMarkerEnd();
	var spacing = (openEnded) ? 0 : this.arrowSpacing + strokeWidth / 2;
	var startSize = this.startSize + strokeWidth;
	var endSize = this.endSize + strokeWidth;

	// Rounded joins make no visual difference on the fine polyline and their
	// fixed-size control point offsets overshoot its short segments
	var isRounded = !isCurved && this.isArrowRounded();

	// Markers are painted straight so the curve is cut where the marker
	// starts and the removed part replaced by the chord that the marker
	// rides on, with its base on the curve
	if (isCurved && !openEnded)
	{
		if (markerStart)
		{
			pts = this.trimCurveForMarker(pts, spacing + startSize, true);
		}

		if (markerEnd)
		{
			pts = this.trimCurveForMarker(pts, spacing + endSize, false);
		}
	}

	// Base vector (between first points)
	var pe = pts[pts.length - 1];
	var dx = pts[1].x - pts[0].x;
	var dy = pts[1].y - pts[0].y;
	var dist = Math.sqrt(dx * dx + dy * dy);
	
	if (dist == 0)
	{
		return;
	}
	
	// Computes the norm and the inverse norm
	var nx = dx / dist;
	var nx2, nx1 = nx;
	var ny = dy / dist;
	var ny2, ny1 = ny;
	var orthx = edgeWidth * ny;
	var orthy = -edgeWidth * nx;
	
	// Stores the inbound function calls in reverse order in fns
	var fns = [];
	
	if (isRounded)
	{
		c.setLineJoin('round');
	}
	else if (pts.length > 2)
	{
		// Only mitre if there are waypoints
		c.setMiterLimit(1.42);
	}

	c.begin();

	var startNx = nx;
	var startNy = ny;

	if (markerStart && !openEnded)
	{
		this.paintMarker(c, pts[0].x, pts[0].y, nx, ny, startSize, startWidth, edgeWidth, spacing, true);
	}
	else
	{
		var outStartX = pts[0].x + orthx / 2 + spacing * nx;
		var outStartY = pts[0].y + orthy / 2 + spacing * ny;
		var inEndX = pts[0].x - orthx / 2 + spacing * nx;
		var inEndY = pts[0].y - orthy / 2 + spacing * ny;
		
		if (openEnded)
		{
			c.moveTo(outStartX, outStartY);
			
			fns.push(function()
			{
				c.lineTo(inEndX, inEndY);
			});
		}
		else
		{
			c.moveTo(inEndX, inEndY);
			c.lineTo(outStartX, outStartY);
		}
	}
	
	var dx1 = 0;
	var dy1 = 0;
	var dist1 = 0;

	for (var i = 0; i < pts.length - 2; i++)
	{
		// Work out in which direction the line is bending
		var pos = mxUtils.relativeCcw(pts[i].x, pts[i].y,
				pts[i + 1].x, pts[i + 1].y,
				pts[i + 2].x, pts[i + 2].y);

		dx1 = pts[i + 2].x - pts[i + 1].x;
		dy1 = pts[i + 2].y - pts[i + 1].y;

		dist1 = Math.sqrt(dx1 * dx1 + dy1 * dy1);
		
		if (dist1 != 0)
		{
			nx1 = dx1 / dist1;
			ny1 = dy1 / dist1;
			
			var tmp1 = nx * nx1 + ny * ny1;
			var tmp = Math.max(Math.sqrt((tmp1 + 1) / 2), 0.04);
			
			// Work out the normal orthogonal to the line through the control point and the edge sides intersection
			nx2 = (nx + nx1);
			ny2 = (ny + ny1);
	
			var dist2 = Math.sqrt(nx2 * nx2 + ny2 * ny2);
			
			if (dist2 != 0)
			{
				nx2 = nx2 / dist2;
				ny2 = ny2 / dist2;
				
				// Higher strokewidths require a larger minimum bend, 0.35 covers all but the most extreme cases
				var strokeWidthFactor = Math.max(tmp, Math.min(this.strokewidth / 200 + 0.04, 0.35));
				var angleFactor = (pos != 0 && isRounded) ? Math.max(0.1, strokeWidthFactor) : Math.max(tmp, 0.06);

				var outX = pts[i + 1].x + ny2 * edgeWidth / 2 / angleFactor;
				var outY = pts[i + 1].y - nx2 * edgeWidth / 2 / angleFactor;
				var inX = pts[i + 1].x - ny2 * edgeWidth / 2 / angleFactor;
				var inY = pts[i + 1].y + nx2 * edgeWidth / 2 / angleFactor;
				
				if (pos == 0 || !isRounded)
				{
					// If the two segments are aligned, or if we're not drawing curved sections between segments
					// just draw straight to the intersection point
					c.lineTo(outX, outY);
					
					(function(x, y)
					{
						fns.push(function()
						{
							c.lineTo(x, y);
						});
					})(inX, inY);
				}
				else if (pos == -1)
				{
					var c1x = inX + ny * edgeWidth;
					var c1y = inY - nx * edgeWidth;
					var c2x = inX + ny1 * edgeWidth;
					var c2y = inY - nx1 * edgeWidth;
					c.lineTo(c1x, c1y);
					c.quadTo(outX, outY, c2x, c2y);
					
					(function(x, y)
					{
						fns.push(function()
						{
							c.lineTo(x, y);
						});
					})(inX, inY);
				}
				else
				{
					c.lineTo(outX, outY);
					
					(function(x, y)
					{
						var c1x = outX - ny * edgeWidth;
						var c1y = outY + nx * edgeWidth;
						var c2x = outX - ny1 * edgeWidth;
						var c2y = outY + nx1 * edgeWidth;
						
						fns.push(function()
						{
							c.quadTo(x, y, c1x, c1y);
						});
						fns.push(function()
						{
							c.lineTo(c2x, c2y);
						});
					})(inX, inY);
				}
				
				nx = nx1;
				ny = ny1;
			}
		}
	}
	
	orthx = edgeWidth * ny1;
	orthy = - edgeWidth * nx1;

	if (markerEnd && !openEnded)
	{
		this.paintMarker(c, pe.x, pe.y, -nx, -ny, endSize, endWidth, edgeWidth, spacing, false);
	}
	else
	{
		c.lineTo(pe.x - spacing * nx1 + orthx / 2, pe.y - spacing * ny1 + orthy / 2);
		
		var inStartX = pe.x - spacing * nx1 - orthx / 2;
		var inStartY = pe.y - spacing * ny1 - orthy / 2;

		if (!openEnded)
		{
			c.lineTo(inStartX, inStartY);
		}
		else
		{
			c.moveTo(inStartX, inStartY);
			
			fns.splice(0, 0, function()
			{
				c.moveTo(inStartX, inStartY);
			});
		}
	}
	
	for (var i = fns.length - 1; i >= 0; i--)
	{
		fns[i]();
	}

	if (openEnded)
	{
		c.end();
		c.stroke();
	}
	else
	{
		c.close();
		c.fillAndStroke();
	}
	
	// Workaround for shadow on top of base arrow
	c.setShadow(false);
	
	// Need to redraw the markers without the low miter limit
	c.setMiterLimit(4);
	
	if (isRounded)
	{
		c.setLineJoin('flat');
	}

	if (pts.length > 2)
	{
		// Only to repaint markers if no waypoints
		// Need to redraw the markers without the low miter limit
		c.setMiterLimit(4);
		if (markerStart && !openEnded)
		{
			c.begin();
			this.paintMarker(c, pts[0].x, pts[0].y, startNx, startNy, startSize, startWidth, edgeWidth, spacing, true);
			c.stroke();
			c.end();
		}
		
		if (markerEnd && !openEnded)
		{
			c.begin();
			this.paintMarker(c, pe.x, pe.y, -nx, -ny, endSize, endWidth, edgeWidth, spacing, true);
			c.stroke();
			c.end();
		}
	}
};

/**
 * Function: paintMarker
 * 
 * Paints the marker.
 */
mxArrowConnector.prototype.paintMarker = function(c, ptX, ptY, nx, ny, size, arrowWidth, edgeWidth, spacing, initialMove)
{
	var widthArrowRatio = edgeWidth / arrowWidth;
	var orthx = edgeWidth * ny / 2;
	var orthy = -edgeWidth * nx / 2;

	var spaceX = (spacing + size) * nx;
	var spaceY = (spacing + size) * ny;

	if (initialMove)
	{
		c.moveTo(ptX - orthx + spaceX, ptY - orthy + spaceY);
	}
	else
	{
		c.lineTo(ptX - orthx + spaceX, ptY - orthy + spaceY);
	}

	c.lineTo(ptX - orthx / widthArrowRatio + spaceX, ptY - orthy / widthArrowRatio + spaceY);
	c.lineTo(ptX + spacing * nx, ptY + spacing * ny);
	c.lineTo(ptX + orthx / widthArrowRatio + spaceX, ptY + orthy / widthArrowRatio + spaceY);
	c.lineTo(ptX + orthx + spaceX, ptY + orthy + spaceY);
}

/**
 * Function: isArrowRounded
 * 
 * Returns wether the arrow is rounded
 */
mxArrowConnector.prototype.isArrowRounded = function()
{
	return this.isRounded;
};

/**
 * Function: isCurved
 *
 * Returns whether the edge path is painted as a curve.
 */
mxArrowConnector.prototype.isCurved = function()
{
	return this.style != null && this.style[mxConstants.STYLE_CURVED] == 1;
};

/**
 * Function: getCurvePoints
 *
 * Returns a fine polyline that approximates the curve painted by
 * <mxPolyline.paintCurvedLine> for the given guide points (a quadratic
 * spline through the midpoints between consecutive control points). The
 * number of samples per curve segment is based on its length on the
 * screen, or at 400% in model units, where the curve is zoomed without
 * being painted again.
 */
mxArrowConnector.prototype.getCurvePoints = function(pts)
{
	var result = [pts[0]];
	var n = pts.length;
	var p0 = pts[0];
	var s = (this.inModelUnits) ? Math.max(this.scale, 4) : this.scale;

	for (var i = 1; i < n - 1; i++)
	{
		var pc = pts[i];
		var pe = (i < n - 2) ? new mxPoint((pts[i].x + pts[i + 1].x) / 2,
			(pts[i].y + pts[i + 1].y) / 2) : pts[i + 1];
		var dx0 = pc.x - p0.x;
		var dy0 = pc.y - p0.y;
		var dx1 = pe.x - pc.x;
		var dy1 = pe.y - pc.y;
		var len = (Math.sqrt(dx0 * dx0 + dy0 * dy0) +
			Math.sqrt(dx1 * dx1 + dy1 * dy1)) * s;
		var steps = Math.max(4, Math.min(Math.ceil(len / 8), 64));

		for (var j = 1; j <= steps; j++)
		{
			var u = j / steps;
			var iu = 1 - u;

			result.push(new mxPoint(
				iu * iu * p0.x + 2 * iu * u * pc.x + u * u * pe.x,
				iu * iu * p0.y + 2 * iu * u * pc.y + u * u * pe.y));
		}

		p0 = pe;
	}

	return result;
};

/**
 * Function: trimCurveForMarker
 *
 * Removes the part of the given points that is covered by the marker at
 * the given distance from the first (source) or last terminal point and
 * replaces it with the point at exactly that distance, so that the marker
 * base sits on the curve and the last segment is the chord the marker is
 * painted on. Returns the points unchanged if the curve is shorter than
 * the marker.
 */
mxArrowConnector.prototype.trimCurveForMarker = function(pts, dist, source)
{
	var n = pts.length;
	var pc = (source) ? pts[0] : pts[n - 1];

	// Returns the point between the outer point p0 and the inner point p1
	// at the given distance to the terminal point
	function cutPoint(p0, p1)
	{
		var dx = p1.x - p0.x;
		var dy = p1.y - p0.y;
		var fx = p0.x - pc.x;
		var fy = p0.y - pc.y;
		var a = dx * dx + dy * dy;
		var b = 2 * (fx * dx + fy * dy);
		var c = fx * fx + fy * fy - dist * dist;
		var disc = b * b - 4 * a * c;

		if (a == 0 || disc < 0)
		{
			return p0;
		}

		var t = Math.max(0, Math.min(1, (-b - Math.sqrt(disc)) / (2 * a)));

		return new mxPoint(p0.x + t * dx, p0.y + t * dy);
	};

	if (source)
	{
		for (var i = 1; i < n - 1; i++)
		{
			var dx = pts[i].x - pc.x;
			var dy = pts[i].y - pc.y;

			if (dx * dx + dy * dy >= dist * dist)
			{
				return [pc, cutPoint(pts[i], pts[i - 1])].concat(pts.slice(i));
			}
		}
	}
	else
	{
		for (var i = n - 2; i > 0; i--)
		{
			var dx = pts[i].x - pc.x;
			var dy = pts[i].y - pc.y;

			if (dx * dx + dy * dy >= dist * dist)
			{
				var result = pts.slice(0, i + 1);
				result.push(cutPoint(pts[i], pts[i + 1]));
				result.push(pc);

				return result;
			}
		}
	}

	return pts;
};

/**
 * Function: getStartArrowWidth
 * 
 * Returns the width of the start arrow
 */
mxArrowConnector.prototype.getStartArrowWidth = function()
{
	return mxConstants.ARROW_WIDTH;
};

/**
 * Function: getEndArrowWidth
 * 
 * Returns the width of the end arrow
 */
mxArrowConnector.prototype.getEndArrowWidth = function()
{
	return mxConstants.ARROW_WIDTH;
};

/**
 * Function: getEdgeWidth
 * 
 * Returns the width of the body of the edge
 */
mxArrowConnector.prototype.getEdgeWidth = function()
{
	return mxConstants.ARROW_WIDTH / 3;
};

/**
 * Function: isOpenEnded
 * 
 * Returns whether the ends of the shape are drawn
 */
mxArrowConnector.prototype.isOpenEnded = function()
{
	return false;
};

/**
 * Function: isMarkerStart
 * 
 * Returns whether the start marker is drawn
 */
mxArrowConnector.prototype.isMarkerStart = function()
{
	return (mxUtils.getValue(this.style, mxConstants.STYLE_STARTARROW, mxConstants.NONE) != mxConstants.NONE);
};

/**
 * Function: isMarkerEnd
 * 
 * Returns whether the end marker is drawn
 */
mxArrowConnector.prototype.isMarkerEnd = function()
{
	return (mxUtils.getValue(this.style, mxConstants.STYLE_ENDARROW, mxConstants.NONE) != mxConstants.NONE);
};

;
// ---- mxgraph/src/shape/mxCloud.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxCloud
 *
 * Extends <mxActor> to implement a cloud shape.
 * 
 * This shape is registered under <mxConstants.SHAPE_CLOUD> in
 * <mxCellRenderer>.
 * 
 * Constructor: mxCloud
 *
 * Constructs a new cloud shape.
 * 
 * Parameters:
 * 
 * bounds - <mxRectangle> that defines the bounds. This is stored in
 * <mxShape.bounds>.
 * fill - String that defines the fill color. This is stored in <fill>.
 * stroke - String that defines the stroke color. This is stored in <stroke>.
 * strokewidth - Optional integer that defines the stroke width. Default is
 * 1. This is stored in <strokewidth>.
 */
function mxCloud(bounds, fill, stroke, strokewidth)
{
	mxActor.call(this);
	this.bounds = bounds;
	this.fill = fill;
	this.stroke = stroke;
	this.strokewidth = (strokewidth != null) ? strokewidth : 1;
};

/**
 * Extends mxActor.
 */
mxUtils.extend(mxCloud, mxActor);

/**
 * Function: redrawPath
 *
 * Draws the path for this shape.
 */
mxCloud.prototype.redrawPath = function(c, x, y, w, h)
{
	c.moveTo(0.25 * w, 0.25 * h);
	c.curveTo(0.05 * w, 0.25 * h, 0, 0.5 * h, 0.16 * w, 0.55 * h);
	c.curveTo(0, 0.66 * h, 0.18 * w, 0.9 * h, 0.31 * w, 0.8 * h);
	c.curveTo(0.4 * w, h, 0.7 * w, h, 0.8 * w, 0.8 * h);
	c.curveTo(w, 0.8 * h, w, 0.6 * h, 0.875 * w, 0.5 * h);
	c.curveTo(w, 0.3 * h, 0.8 * w, 0.1 * h, 0.625 * w, 0.2 * h);
	c.curveTo(0.5 * w, 0.05 * h, 0.3 * w, 0.05 * h, 0.25 * w, 0.25 * h);
	c.close();
};

;
// ---- mxgraph/src/shape/mxConnector.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxConnector
 * 
 * Extends <mxShape> to implement a connector shape. The connector
 * shape allows for arrow heads on either side.
 * 
 * This shape is registered under <mxConstants.SHAPE_CONNECTOR> in
 * <mxCellRenderer>.
 * 
 * Constructor: mxConnector
 * 
 * Constructs a new connector shape.
 * 
 * Parameters:
 * 
 * points - Array of <mxPoints> that define the points. This is stored in
 * <mxShape.points>.
 * stroke - String that defines the stroke color. This is stored in <stroke>.
 * Default is 'black'.
 * strokewidth - Optional integer that defines the stroke width. Default is
 * 1. This is stored in <strokewidth>.
 */
function mxConnector(points, stroke, strokewidth)
{
	mxPolyline.call(this, points, stroke, strokewidth);
};

/**
 * Extends mxPolyline.
 */
mxUtils.extend(mxConnector, mxPolyline);

/**
 * Function: updateBoundingBox
 *
 * Updates the <boundingBox> for this shape using <createBoundingBox> and
 * <augmentBoundingBox> and stores the result in <boundingBox>.
 */
mxConnector.prototype.updateBoundingBox = function()
{
	this.useSvgBoundingBox = this.style != null && this.style[mxConstants.STYLE_CURVED] == 1;
	mxShape.prototype.updateBoundingBox.apply(this, arguments);
};

/**
 * Function: paintEdgeShape
 * 
 * Paints the line shape.
 */
mxConnector.prototype.paintEdgeShape = function(c, pts)
{
	// The indirection via functions for markers is needed in
	// order to apply the offsets before painting the line and
	// paint the markers after painting the line.
	var sourceMarker = this.createMarker(c, pts, true);
	var targetMarker = this.createMarker(c, pts, false);
	mxPolyline.prototype.paintEdgeShape.apply(this, arguments);

	// Disables shadows, dashed styles and fixes fill and stroke color for markers
	c.setShadow(false);
	c.setDashed(false);
	var startStroke = null;
	
	if (sourceMarker != null)
	{
		c.setFillColor(mxUtils.getValue(this.style,
			mxConstants.STYLE_STARTFILLCOLOR, this.stroke));
		startStroke = mxUtils.getValue(this.style,
			mxConstants.STYLE_STARTSTROKECOLOR, null);

		if (startStroke != null)
		{
			c.setStrokeColor(startStroke);
		}

		sourceMarker();
	}
	
	if (targetMarker != null)
	{
		c.setFillColor(mxUtils.getValue(this.style,
			mxConstants.STYLE_ENDFILLCOLOR, this.stroke));
		var endStroke = mxUtils.getValue(this.style,
			mxConstants.STYLE_ENDSTROKECOLOR, null);

		if (endStroke != null)
		{
			c.setStrokeColor(endStroke);
		}
		else if (startStroke != null)
		{
			c.setStrokeColor(this.stroke);
		}

		targetMarker();
	}
};

/**
 * Function: createMarker
 * 
 * Prepares the marker by adding offsets in pts and returning a function to
 * paint the marker.
 */
mxConnector.prototype.createMarker = function(c, pts, source)
{
	var result = null;
	var n = pts.length;
	var type = mxUtils.getValue(this.style, (source) ?
		mxConstants.STYLE_STARTARROW : mxConstants.STYLE_ENDARROW);
	var p0 = (source) ? pts[1] : pts[n - 2];
	var pe = (source) ? pts[0] : pts[n - 1];

	if (type != null && p0 != null && pe != null)
	{
		// Computes the norm and the inverse norm
		var dx = pe.x - p0.x;
		var dy = pe.y - p0.y;
		var dist = Math.sqrt(dx * dx + dy * dy);
		
		var unitX = dx / dist;
		var unitY = dy / dist;
		
		var size = mxUtils.getNumber(this.style, (source) ? mxConstants.STYLE_STARTSIZE :
			mxConstants.STYLE_ENDSIZE, mxConstants.DEFAULT_MARKERSIZE);
		
		// Allow for stroke width in the end point used and the 
		// orthogonal vectors describing the direction of the marker
		var filled = this.style[(source) ? mxConstants.STYLE_STARTFILL :
			mxConstants.STYLE_ENDFILL] != 0;
		
		result = mxMarker.createMarker(c, this, type, pe, unitX, unitY,
			size, source, this.strokewidth, filled);
	}
	
	return result;
};

/**
 * Function: augmentBoundingBox
 *
 * Augments the bounding box with the strokewidth and shadow offsets.
 */
mxConnector.prototype.augmentBoundingBox = function(bbox)
{
	mxShape.prototype.augmentBoundingBox.apply(this, arguments);
	
	// Adds marker sizes
	var size = 0;
	
	if (mxUtils.getValue(this.style, mxConstants.STYLE_STARTARROW, mxConstants.NONE) != mxConstants.NONE)
	{
		size = mxUtils.getNumber(this.style, mxConstants.STYLE_STARTSIZE, mxConstants.DEFAULT_MARKERSIZE) + 1;
	}
	
	if (mxUtils.getValue(this.style, mxConstants.STYLE_ENDARROW, mxConstants.NONE) != mxConstants.NONE)
	{
		size = Math.max(size, mxUtils.getNumber(this.style, mxConstants.STYLE_ENDSIZE, mxConstants.DEFAULT_MARKERSIZE)) + 1;
	}
	
	bbox.grow(size * this.scale);
};

;
// ---- mxgraph/src/shape/mxDoubleEllipse.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxDoubleEllipse
 *
 * Extends <mxShape> to implement a double ellipse shape. This shape is
 * registered under <mxConstants.SHAPE_DOUBLE_ELLIPSE> in <mxCellRenderer>.
 * Use the following override to only fill the inner ellipse in this shape:
 * 
 * (code)
 * mxDoubleEllipse.prototype.paintVertexShape = function(c, x, y, w, h)
 * {
 *   c.ellipse(x, y, w, h);
 *   c.stroke();
 *   
 *   var inset = mxUtils.getValue(this.style, mxConstants.STYLE_MARGIN, Math.min(3 + this.strokewidth, Math.min(w / 5, h / 5)));
 *   x += inset;
 *   y += inset;
 *   w -= 2 * inset;
 *   h -= 2 * inset;
 *   
 *   if (w > 0 && h > 0)
 *   {
 *     c.ellipse(x, y, w, h);
 *   }
 *   
 *   c.fillAndStroke();
 * };
 * (end)
 * 
 * Constructor: mxDoubleEllipse
 *
 * Constructs a new ellipse shape.
 *
 * Parameters:
 *
 * bounds - <mxRectangle> that defines the bounds. This is stored in
 * <mxShape.bounds>.
 * fill - String that defines the fill color. This is stored in <fill>.
 * stroke - String that defines the stroke color. This is stored in <stroke>.
 * strokewidth - Optional integer that defines the stroke width. Default is
 * 1. This is stored in <strokewidth>.
 */
function mxDoubleEllipse(bounds, fill, stroke, strokewidth)
{
	mxShape.call(this);
	this.bounds = bounds;
	this.fill = fill;
	this.stroke = stroke;
	this.strokewidth = (strokewidth != null) ? strokewidth : 1;
};

/**
 * Extends mxShape.
 */
mxUtils.extend(mxDoubleEllipse, mxShape);

/**
 * Function: paintBackground
 * 
 * Paints the background.
 */
mxDoubleEllipse.prototype.paintBackground = function(c, x, y, w, h)
{
	c.ellipse(x, y, w, h);
	c.fillAndStroke();
};

/**
 * Function: paintForeground
 * 
 * Paints the foreground.
 */
mxDoubleEllipse.prototype.paintForeground = function(c, x, y, w, h)
{
	if (!this.outline)
	{
		var margin = mxUtils.getValue(this.style, mxConstants.STYLE_MARGIN, Math.min(3 + this.strokewidth, Math.min(w / 5, h / 5)));
		x += margin;
		y += margin;
		w -= 2 * margin;
		h -= 2 * margin;
		
		// FIXME: Rounding issues in IE8 standards mode (not in 1.x)
		if (w > 0 && h > 0)
		{
			c.ellipse(x, y, w, h);
		}
		
		c.stroke();
	}
};

/**
 * Function: getLabelBounds
 * 
 * Returns the bounds for the label.
 */
mxDoubleEllipse.prototype.getLabelBounds = function(rect)
{
	var margin = (mxUtils.getValue(this.style, mxConstants.STYLE_MARGIN, Math.min(3 + this.strokewidth,
			Math.min(rect.width / 5 / this.scale, rect.height / 5 / this.scale)))) * this.scale;

	return new mxRectangle(rect.x + margin, rect.y + margin, rect.width - 2 * margin, rect.height - 2 * margin);
};

;
// ---- mxgraph/src/shape/mxEllipse.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxEllipse
 *
 * Extends <mxShape> to implement an ellipse shape.
 * This shape is registered under <mxConstants.SHAPE_ELLIPSE>
 * in <mxCellRenderer>.
 * 
 * Constructor: mxEllipse
 *
 * Constructs a new ellipse shape.
 * 
 * Parameters:
 * 
 * bounds - <mxRectangle> that defines the bounds. This is stored in
 * <mxShape.bounds>.
 * fill - String that defines the fill color. This is stored in <fill>.
 * stroke - String that defines the stroke color. This is stored in <stroke>.
 * strokewidth - Optional integer that defines the stroke width. Default is
 * 1. This is stored in <strokewidth>.
 */
function mxEllipse(bounds, fill, stroke, strokewidth)
{
	mxShape.call(this);
	this.bounds = bounds;
	this.fill = fill;
	this.stroke = stroke;
	this.strokewidth = (strokewidth != null) ? strokewidth : 1;
};

/**
 * Extends mxShape.
 */
mxUtils.extend(mxEllipse, mxShape);

/**
 * Function: paintVertexShape
 *
 * Paints the ellipse shape.
 */
mxEllipse.prototype.paintVertexShape = function(c, x, y, w, h)
{
	c.ellipse(x, y, w, h);
	c.fillAndStroke();

	// Guarded because other shapes borrow this painter via
	// mxEllipse.prototype.paintVertexShape.apply(this, ...) with a
	// non-ellipse `this` (e.g. the UML actor head in Shapes.js)
	if (this.paintCenter != null)
	{
		this.paintCenter(c, x, y, w, h);
	}
};

/**
 * Function: paintCenter
 *
 * Paints the optional filled circle at the center of the ellipse (see
 * <mxConstants.STYLE_CENTER_RADIUS>), e.g. for UML final states. The radius
 * is clamped to the ellipse extent and the circle is filled with
 * <mxConstants.STYLE_CENTER_COLOR> (default is the stroke color).
 *
 * When `centerStroke=1` is set the inner circle is additionally outlined in
 * the shape's own stroke color (default is fill-only).
 */
mxEllipse.prototype.paintCenter = function(c, x, y, w, h)
{
	if (this.style == null || this.outline)
	{
		return;
	}

	var r = Math.min(Math.max(0, mxUtils.getValue(this.style,
		mxConstants.STYLE_CENTER_RADIUS, 0)), w / 2, h / 2);

	if (r > 0)
	{
		var color = mxUtils.getValue(this.style,
			mxConstants.STYLE_CENTER_COLOR, this.stroke);

		if (color != null && color != mxConstants.NONE)
		{
			c.setShadow(false);
			c.setFillColor(color);
			c.ellipse(x + w / 2 - r, y + h / 2 - r, 2 * r, 2 * r);

			// Optional border on the inner circle, drawn in the shape's own
			// stroke color (centerStroke=1). Default stays fill-only.
			if (mxUtils.getValue(this.style, 'centerStroke', 0) == 1 &&
				this.stroke != null && this.stroke != mxConstants.NONE)
			{
				c.setStrokeColor(this.stroke);
				c.fillAndStroke();
			}
			else
			{
				c.fill();
			}
		}
	}
};

;
// ---- mxgraph/src/shape/mxHexagon.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxHexagon
 * 
 * Implementation of the hexagon shape.
 * 
 * Constructor: mxHexagon
 *
 * Constructs a new hexagon shape.
 */
function mxHexagon()
{
	mxActor.call(this);
};

/**
 * Extends mxActor.
 */
mxUtils.extend(mxHexagon, mxActor);

/**
 * Function: redrawPath
 *
 * Draws the path for this shape.
 */
mxHexagon.prototype.redrawPath = function(c, x, y, w, h)
{
	var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
	this.addPoints(c, [new mxPoint(0.25 * w, 0), new mxPoint(0.75 * w, 0), new mxPoint(w, 0.5 * h), new mxPoint(0.75 * w, h),
	                   new mxPoint(0.25 * w, h), new mxPoint(0, 0.5 * h)], this.isRounded, arcSize, true);
};

;
// ---- mxgraph/src/shape/mxImageShape.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxImageShape
 *
 * Extends <mxShape> to implement an image shape. This shape is registered
 * under <mxConstants.SHAPE_IMAGE> in <mxCellRenderer>.
 * 
 * Constructor: mxImageShape
 * 
 * Constructs a new image shape.
 * 
 * Parameters:
 * 
 * bounds - <mxRectangle> that defines the bounds. This is stored in
 * <mxShape.bounds>.
 * image - String that specifies the URL of the image. This is stored in
 * <image>.
 * fill - String that defines the fill color. This is stored in <fill>.
 * stroke - String that defines the stroke color. This is stored in <stroke>.
 * strokewidth - Optional integer that defines the stroke width. Default is
 * 0. This is stored in <strokewidth>.
 */
function mxImageShape(bounds, image, fill, stroke, strokewidth)
{
	mxShape.call(this);
	this.bounds = bounds;
	this.image = image;
	this.fill = fill;
	this.stroke = stroke;
	this.strokewidth = (strokewidth != null) ? strokewidth : 1;
};

/**
 * Extends mxShape.
 */
mxUtils.extend(mxImageShape, mxRectangleShape);

/**
 * Variable: preserveImageAspect
 *
 * Switch to preserve image aspect. Default is true.
 */
mxImageShape.prototype.preserveImageAspect = true;

/**
 * Function: getSvgScreenOffset
 * 
 * Disables offset in IE9 for crisper image output.
 */
mxImageShape.prototype.getSvgScreenOffset = function()
{
	return 0;
};

/**
 * Function: apply
 * 
 * Overrides <mxShape.apply> to replace the fill and stroke colors with the
 * respective values from <mxConstants.STYLE_IMAGE_BACKGROUND> and
 * <mxConstants.STYLE_IMAGE_BORDER>.
 * 
 * Applies the style of the given <mxCellState> to the shape. This
 * implementation assigns the following styles to local fields:
 * 
 * - <mxConstants.STYLE_IMAGE_BACKGROUND> => fill
 * - <mxConstants.STYLE_IMAGE_BORDER> => stroke
 *
 * Parameters:
 *
 * state - <mxCellState> of the corresponding cell.
 */
mxImageShape.prototype.apply = function(state)
{
	mxShape.prototype.apply.apply(this, arguments);
	
	this.fill = null;
	this.stroke = null;
	this.gradient = null;
	
	if (this.style != null)
	{
		this.preserveImageAspect = mxUtils.getNumber(this.style, mxConstants.STYLE_IMAGE_ASPECT, 1) == 1;
		this.imageBackground = mxUtils.getValue(this.style, mxConstants.STYLE_IMAGE_BACKGROUND, null);
		this.imageBorder = mxUtils.getValue(this.style, mxConstants.STYLE_IMAGE_BORDER, null);

		// Legacy support for imageFlipH/V
		this.flipH = this.flipH || mxUtils.getValue(this.style, 'imageFlipH', 0) == 1;
		this.flipV = this.flipV || mxUtils.getValue(this.style, 'imageFlipV', 0) == 1;

		this.clipPath = mxUtils.getValue(this.style, mxConstants.STYLE_CLIP_PATH, null);
	}
};

/**
 * Function: isHtmlAllowed
 * 
 * Returns true if HTML is allowed for this shape. This implementation always
 * returns false.
 */
mxImageShape.prototype.isHtmlAllowed = function()
{
	return !this.preserveImageAspect;
};

/**
 * Function: createHtml
 *
 * Creates and returns the HTML DOM node(s) to represent
 * this shape.
 */
mxImageShape.prototype.createHtml = function()
{
	var node = document.createElement('div');
	node.style.position = 'absolute';

	return node;
};

/**
 * Function: isRoundable
 * 
 * Disables inherited roundable support.
 */
mxImageShape.prototype.isRoundable = function()
{
	return true;
};

/**
 * Function: isGlassable
 *
 * Disables inherited glass support.
 */
mxImageShape.prototype.isGlassable = function()
{
	return false;
};

/**
 * Function: getImageDataUri
 * 
 * Returns the image to be rendered.
 */
mxImageShape.prototype.getImageDataUri = function(c)
{
	return this.image;
};

/**
 * Function: getImageCssVars
 *
 * Returns the optional CSS declarations to be applied to the image
 * content in the given canvas.
 */
mxImageShape.prototype.getImageCssVars = function(c)
{
	return null;
};

/**
 * Function: configurePointerEvents
 * 
 * Configures the pointer events for the given canvas.
 */
mxImageShape.prototype.configurePointerEvents = function(c)
{
	// do nothing
};

/**
 * Function: paintVertexShape
 * 
 * Generic background painting implementation.
 */
mxImageShape.prototype.paintVertexShape = function(c, x, y, w, h)
{
	if (this.image != null)
	{
		var r = (this.isRounded) ? this.getArcSize(w, h) : 0;

		if (this.imageBackground != null)
		{
			// Stroke rendering required for shadow
			c.setFillColor(this.imageBackground);
			c.setStrokeColor(this.imageBorder);

			if (r > 0)
			{
				c.roundrect(x, y, w, h, r, r);
			}
			else
			{
				c.rect(x, y, w, h);
			}

			c.fillAndStroke();
		}

		// FlipH/V are implicit via mxShape.updateTransform
		var clip = this.clipPath;

		if (r > 0)
		{
			var roundVal = ' round ' + (r * 100 / Math.min(w, h)) + '%';

			if (clip != null && clip.substring(0, 5) == 'inset' &&
				clip.indexOf('round') < 0)
			{
				clip = clip.replace(')', roundVal + ')');
			}
			else if (clip == null)
			{
				clip = 'inset(0% 0% 0% 0%' + roundVal + ')';
			}
		}

		c.image(x, y, w, h, this.getImageDataUri(c), this.preserveImageAspect, false, false, clip,
			this.getImageCssVars(c));

		if (this.imageBorder != null)
		{
			c.setShadow(false);
			c.setStrokeColor(this.imageBorder);

			if (r > 0)
			{
				c.roundrect(x, y, w, h, r, r);
			}
			else
			{
				c.rect(x, y, w, h);
			}

			c.stroke();
		}
	}
	else
	{
		mxRectangleShape.prototype.paintBackground.apply(this, arguments);
	}
};

/**
 * Function: redraw
 * 
 * Overrides <mxShape.redraw> to preserve the aspect ratio of images.
 */
mxImageShape.prototype.redrawHtmlShape = function()
{
	this.node.style.left = Math.round(this.bounds.x) + 'px';
	this.node.style.top = Math.round(this.bounds.y) + 'px';
	this.node.style.width = Math.max(0, Math.round(this.bounds.width)) + 'px';
	this.node.style.height = Math.max(0, Math.round(this.bounds.height)) + 'px';
	this.node.innerText = '';

	if (this.image != null)
	{
		var fill = mxUtils.getValue(this.style, mxConstants.STYLE_IMAGE_BACKGROUND, '');
		var stroke = mxUtils.getValue(this.style, mxConstants.STYLE_IMAGE_BORDER, '');
		this.node.style.backgroundColor = fill;
		this.node.style.borderColor = stroke;
		
		var img = document.createElement('img');
		img.setAttribute('border', '0');
		img.style.position = 'absolute';
		img.src = this.image;
		
		var filter = (this.opacity < 100) ? 'alpha(opacity=' + this.opacity + ')' : '';
		this.node.style.filter = filter;
		
		if (this.flipH && this.flipV)
		{
			filter += 'progid:DXImageTransform.Microsoft.BasicImage(rotation=2)';
		}
		else if (this.flipH)
		{
			filter += 'progid:DXImageTransform.Microsoft.BasicImage(mirror=1)';
		}
		else if (this.flipV)
		{
			filter += 'progid:DXImageTransform.Microsoft.BasicImage(rotation=2, mirror=1)';
		}

		if (img.style.filter != filter)
		{
			img.style.filter = filter;
		}

		if (img.nodeName == 'image')
		{
			img.style.rotation = this.rotation;
		}
		else if (this.rotation != 0)
		{
			// LATER: Add flipV/H support
			mxUtils.setPrefixedStyle(img.style, 'transform', 'rotate(' + this.rotation + 'deg)');
		}
		else
		{
			mxUtils.setPrefixedStyle(img.style, 'transform', '');
		}

		// Known problem: IE clips top line of image for certain angles
		img.style.width = this.node.style.width;
		img.style.height = this.node.style.height;
		
		this.node.style.backgroundImage = '';
		this.node.appendChild(img);
	}
	else
	{
		this.setTransparentBackgroundImage(this.node);
	}
};

;
// ---- mxgraph/src/shape/mxLabel.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxLabel
 *
 * Extends <mxShape> to implement an image shape with a label.
 * This shape is registered under <mxConstants.SHAPE_LABEL> in
 * <mxCellRenderer>.
 * 
 * Constructor: mxLabel
 *
 * Constructs a new label shape.
 * 
 * Parameters:
 * 
 * bounds - <mxRectangle> that defines the bounds. This is stored in
 * <mxShape.bounds>.
 * fill - String that defines the fill color. This is stored in <fill>.
 * stroke - String that defines the stroke color. This is stored in <stroke>.
 * strokewidth - Optional integer that defines the stroke width. Default is
 * 1. This is stored in <strokewidth>.
 */
function mxLabel(bounds, fill, stroke, strokewidth)
{
	mxRectangleShape.call(this, bounds, fill, stroke, strokewidth);
};

/**
 * Extends mxShape.
 */
mxUtils.extend(mxLabel, mxRectangleShape);

/**
 * Variable: imageSize
 *
 * Default width and height for the image. Default is
 * <mxConstants.DEFAULT_IMAGESIZE>.
 */
mxLabel.prototype.imageSize = mxConstants.DEFAULT_IMAGESIZE;

/**
 * Variable: spacing
 *
 * Default value for image spacing. Default is 2.
 */
mxLabel.prototype.spacing = 2;

/**
 * Variable: indicatorSize
 *
 * Default width and height for the indicicator. Default is 10.
 */
mxLabel.prototype.indicatorSize = 10;

/**
 * Variable: indicatorSpacing
 *
 * Default spacing between image and indicator. Default is 2.
 */
mxLabel.prototype.indicatorSpacing = 2;

/**
 * Function: init
 *
 * Initializes the shape and the <indicator>.
 */
mxLabel.prototype.init = function(container)
{
	mxShape.prototype.init.apply(this, arguments);

	if (this.indicatorShape != null)
	{
		this.indicator = new this.indicatorShape();
		this.indicator.dialect = this.dialect;
		this.indicator.init(this.node);
	}
};

/**
 * Function: redraw
 *
 * Reconfigures this shape. This will update the colors of the indicator
 * and reconfigure it if required.
 */
mxLabel.prototype.redraw = function()
{
	if (this.indicator != null)
	{
		this.indicator.fill = this.indicatorColor;
		this.indicator.stroke = this.indicatorStrokeColor;
		this.indicator.gradient = this.indicatorGradientColor;
		this.indicator.direction = this.indicatorDirection;
		this.indicator.redraw();
	}
	
	mxShape.prototype.redraw.apply(this, arguments);
};

/**
 * Function: isHtmlAllowed
 *
 * Returns true for non-rounded, non-rotated shapes with no glass gradient and
 * no indicator shape.
 */
mxLabel.prototype.isHtmlAllowed = function()
{
	return mxRectangleShape.prototype.isHtmlAllowed.apply(this, arguments) &&
		this.indicatorColor == null && this.indicatorShape == null;
};

/**
 * Function: paintForeground
 * 
 * Generic background painting implementation.
 */
mxLabel.prototype.paintForeground = function(c, x, y, w, h)
{
	this.paintImage(c, x, y, w, h);
	this.paintIndicator(c, x, y, w, h);
	
	mxRectangleShape.prototype.paintForeground.apply(this, arguments);
};

/**
 * Function: paintImage
 * 
 * Generic background painting implementation.
 */
mxLabel.prototype.paintImage = function(c, x, y, w, h)
{
	if (this.image != null)
	{
		var bounds = this.getImageBounds(x, y, w, h);
		var clipPath = mxUtils.getValue(this.style, mxConstants.STYLE_CLIP_PATH, null);
		c.image(bounds.x, bounds.y, bounds.width, bounds.height, this.image, false, false, false, clipPath);
	}
};

/**
 * Function: getImageBounds
 * 
 * Generic background painting implementation.
 */
mxLabel.prototype.getImageBounds = function(x, y, w, h)
{
	var align = mxUtils.getValue(this.style, mxConstants.STYLE_IMAGE_ALIGN, mxConstants.ALIGN_LEFT);
	var valign = mxUtils.getValue(this.style, mxConstants.STYLE_IMAGE_VERTICAL_ALIGN, mxConstants.ALIGN_MIDDLE);
	var width = mxUtils.getNumber(this.style, mxConstants.STYLE_IMAGE_WIDTH, mxConstants.DEFAULT_IMAGESIZE);
	var height = mxUtils.getNumber(this.style, mxConstants.STYLE_IMAGE_HEIGHT, mxConstants.DEFAULT_IMAGESIZE);
	var spacing = mxUtils.getNumber(this.style, mxConstants.STYLE_SPACING, this.spacing) + 5;

	if (align == mxConstants.ALIGN_CENTER)
	{
		x += (w - width) / 2;
	}
	else if (align == mxConstants.ALIGN_RIGHT)
	{
		x += w - width - spacing;
	}
	else // default is left
	{
		x += spacing;
	}

	if (valign == mxConstants.ALIGN_TOP)
	{
		y += spacing;
	}
	else if (valign == mxConstants.ALIGN_BOTTOM)
	{
		y += h - height - spacing;
	}
	else // default is middle
	{
		y += (h - height) / 2;
	}
	
	return new mxRectangle(x, y, width, height);
};

/**
 * Function: paintIndicator
 * 
 * Generic background painting implementation.
 */
mxLabel.prototype.paintIndicator = function(c, x, y, w, h)
{
	if (this.indicator != null)
	{
		this.indicator.bounds = this.getIndicatorBounds(x, y, w, h);
		this.indicator.paint(c);
	}
	else if (this.indicatorImage != null)
	{
		var bounds = this.getIndicatorBounds(x, y, w, h);
		c.image(bounds.x, bounds.y, bounds.width, bounds.height, this.indicatorImage, false, false, false);
	}
};

/**
 * Function: getIndicatorBounds
 * 
 * Generic background painting implementation.
 */
mxLabel.prototype.getIndicatorBounds = function(x, y, w, h)
{
	var align = mxUtils.getValue(this.style, mxConstants.STYLE_IMAGE_ALIGN, mxConstants.ALIGN_LEFT);
	var valign = mxUtils.getValue(this.style, mxConstants.STYLE_IMAGE_VERTICAL_ALIGN, mxConstants.ALIGN_MIDDLE);
	var width = mxUtils.getNumber(this.style, mxConstants.STYLE_INDICATOR_WIDTH, this.indicatorSize);
	var height = mxUtils.getNumber(this.style, mxConstants.STYLE_INDICATOR_HEIGHT, this.indicatorSize);
	var spacing = this.spacing + 5;		
	
	if (align == mxConstants.ALIGN_RIGHT)
	{
		x += w - width - spacing;
	}
	else if (align == mxConstants.ALIGN_CENTER)
	{
		x += (w - width) / 2;
	}
	else // default is left
	{
		x += spacing;
	}
	
	if (valign == mxConstants.ALIGN_BOTTOM)
	{
		y += h - height - spacing;
	}
	else if (valign == mxConstants.ALIGN_TOP)
	{
		y += spacing;
	}
	else // default is middle
	{
		y += (h - height) / 2;
	}
	
	return new mxRectangle(x, y, width, height);
};
/**
 * Function: redrawHtmlShape
 * 
 * Generic background painting implementation.
 */
mxLabel.prototype.redrawHtmlShape = function()
{
	mxRectangleShape.prototype.redrawHtmlShape.apply(this, arguments);
	
	// Removes all children
	while(this.node.hasChildNodes())
	{
		this.node.removeChild(this.node.lastChild);
	}
	
	if (this.image != null)
	{
		var node = document.createElement('img');
		node.style.position = 'relative';
		node.setAttribute('border', '0');
		
		var bounds = this.getImageBounds(this.bounds.x, this.bounds.y, this.bounds.width, this.bounds.height);
		bounds.x -= this.bounds.x;
		bounds.y -= this.bounds.y;

		node.style.left = Math.round(bounds.x) + 'px';
		node.style.top = Math.round(bounds.y) + 'px';
		node.style.width = Math.round(bounds.width) + 'px';
		node.style.height = Math.round(bounds.height) + 'px';
		
		node.src = this.image;
		
		this.node.appendChild(node);
	}
};

;
// ---- mxgraph/src/shape/mxLine.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxLine
 *
 * Extends <mxShape> to implement a horizontal line shape.
 * This shape is registered under <mxConstants.SHAPE_LINE> in
 * <mxCellRenderer>.
 * 
 * Constructor: mxLine
 *
 * Constructs a new line shape.
 * 
 * Parameters:
 * 
 * bounds - <mxRectangle> that defines the bounds. This is stored in
 * <mxShape.bounds>.
 * stroke - String that defines the stroke color. Default is 'black'. This is
 * stored in <stroke>.
 * strokewidth - Optional integer that defines the stroke width. Default is
 * 1. This is stored in <strokewidth>.
 */
function mxLine(bounds, stroke, strokewidth, vertical)
{
	mxShape.call(this);
	this.bounds = bounds;
	this.stroke = stroke;
	this.strokewidth = (strokewidth != null) ? strokewidth : 1;
	this.vertical = (vertical != null) ? vertical : this.vertical;
};

/**
 * Extends mxShape.
 */
mxUtils.extend(mxLine, mxShape);

/**
 * Function: vertical
 * 
 * Whether to paint a vertical line.
 */
mxLine.prototype.vertical = false;

/**
 * Function: paintVertexShape
 * 
 * Redirects to redrawPath for subclasses to work.
 */
mxLine.prototype.paintVertexShape = function(c, x, y, w, h)
{
	c.begin();

	if (this.vertical)
	{
		var mid = x + w / 2;
		c.moveTo(mid, y);
		c.lineTo(mid, y + h);
	}
	else
	{
		var mid = y + h / 2;
		c.moveTo(x, mid);
		c.lineTo(x + w, mid);
	}

	c.stroke();
};

;
// ---- mxgraph/src/shape/mxRhombus.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxRhombus
 *
 * Extends <mxShape> to implement a rhombus (aka diamond) shape.
 * This shape is registered under <mxConstants.SHAPE_RHOMBUS>
 * in <mxCellRenderer>.
 * 
 * Constructor: mxRhombus
 *
 * Constructs a new rhombus shape.
 * 
 * Parameters:
 * 
 * bounds - <mxRectangle> that defines the bounds. This is stored in
 * <mxShape.bounds>.
 * fill - String that defines the fill color. This is stored in <fill>.
 * stroke - String that defines the stroke color. This is stored in <stroke>.
 * strokewidth - Optional integer that defines the stroke width. Default is
 * 1. This is stored in <strokewidth>.
 */
function mxRhombus(bounds, fill, stroke, strokewidth)
{
	mxShape.call(this);
	this.bounds = bounds;
	this.fill = fill;
	this.stroke = stroke;
	this.strokewidth = (strokewidth != null) ? strokewidth : 1;
};

/**
 * Extends mxShape.
 */
mxUtils.extend(mxRhombus, mxShape);

/**
 * Function: isRoundable
 * 
 * Adds roundable support.
 */
mxRhombus.prototype.isRoundable = function()
{
	return true;
};

/**
 * Function: paintVertexShape
 * 
 * Generic painting implementation.
 */
mxRhombus.prototype.paintVertexShape = function(c, x, y, w, h)
{
	var hw = w / 2;
	var hh = h / 2;
	
	var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
	c.begin();
	this.addPoints(c, [new mxPoint(x + hw, y), new mxPoint(x + w, y + hh), new mxPoint(x + hw, y + h),
	     new mxPoint(x, y + hh)], this.isRounded, arcSize, true);
	c.fillAndStroke();
};

;
// ---- mxgraph/src/shape/mxSwimlane.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxSwimlane
 *
 * Extends <mxShape> to implement a swimlane shape. This shape is registered
 * under <mxConstants.SHAPE_SWIMLANE> in <mxCellRenderer>. Use the
 * <mxConstants.STYLE_STYLE_STARTSIZE> to define the size of the title
 * region, <mxConstants.STYLE_SWIMLANE_FILLCOLOR> for the content area fill,
 * <mxConstants.STYLE_SEPARATORCOLOR> to draw an additional vertical separator
 * and <mxConstants.STYLE_SWIMLANE_LINE> to hide the line between the title
 * region and the content area. The <mxConstants.STYLE_HORIZONTAL> affects
 * the orientation of this shape, not only its label.
 * 
 * Constructor: mxSwimlane
 *
 * Constructs a new swimlane shape.
 * 
 * Parameters:
 * 
 * bounds - <mxRectangle> that defines the bounds. This is stored in
 * <mxShape.bounds>.
 * fill - String that defines the fill color. This is stored in <fill>.
 * stroke - String that defines the stroke color. This is stored in <stroke>.
 * strokewidth - Optional integer that defines the stroke width. Default is
 * 1. This is stored in <strokewidth>.
 */
function mxSwimlane(bounds, fill, stroke, strokewidth)
{
	mxShape.call(this);
	this.bounds = bounds;
	this.fill = fill;
	this.stroke = stroke;
	this.strokewidth = (strokewidth != null) ? strokewidth : 1;
};

/**
 * Extends mxShape.
 */
mxUtils.extend(mxSwimlane, mxShape);

/**
 * Variable: imageSize
 *
 * Default imagewidth and imageheight if an image but no imagewidth
 * and imageheight are defined in the style. Value is 16.
 */
mxSwimlane.prototype.imageSize = 16;

/**
 * Variable: fixedHeaderDefault
 *
 * Default value for the fixedHeader style. If true, the swimlane header is
 * always rendered even when startSize is 0. Subclasses may set this to false
 * so that startSize of 0 falls back to non-swimlane rendering. Default is true.
 */
mxSwimlane.prototype.fixedHeaderDefault = true;

/**
 * Function: apply
 * 
 * Extends mxShape to update the swimlane styles.
 *
 * Parameters:
 *
 * state - <mxCellState> of the corresponding cell.
 */
 mxSwimlane.prototype.apply = function(state)
{
	var old = this.spacing;
	mxShape.prototype.apply.apply(this, arguments);
	
	if (this.style != null)
	{
		this.laneFill = mxUtils.getValue(this.style,
			mxConstants.STYLE_SWIMLANE_FILLCOLOR,
			mxConstants.NONE);
	}
};

/**
 * Function: isRoundable
 * 
 * Adds roundable support.
 */
mxSwimlane.prototype.isRoundable = function()
{
	return true;
};

/**
 * Function: isGlassable
 *
 * Adds glass support for the title area.
 */
mxSwimlane.prototype.isGlassable = function()
{
	return true;
};

/**
 * Function: getTitleSize
 * 
 * Returns the title size.
 */
mxSwimlane.prototype.getTitleSize = function()
{
	return Math.max(0, mxUtils.getValue(this.style,
		mxConstants.STYLE_STARTSIZE,
		mxConstants.DEFAULT_STARTSIZE));
};

/**
 * Function: getFooterSize
 *
 * Returns the size of the footer, the filled and bordered region painted at the
 * end of the swimlane opposite the title. Default is 0 (no footer).
 */
mxSwimlane.prototype.getFooterSize = function()
{
	return Math.max(0, mxUtils.getValue(this.style,
		mxConstants.STYLE_FOOTER_SIZE, 0));
};

/**
 * Function: getLabelBounds
 * 
 * Returns the bounding box for the label.
 */
mxSwimlane.prototype.getLabelBounds = function(rect)
{
	var start = this.getTitleSize();
	var fixedHeader = mxUtils.getValue(this.style,
		mxConstants.STYLE_FIXED_HEADER, this.fixedHeaderDefault);

	if (start == 0 && !fixedHeader)
	{
		return mxShape.prototype.getLabelBounds.apply(this, arguments);
	}

	var flipH = mxUtils.getValue(this.style, mxConstants.STYLE_FLIPH, 0) == 1;
	var flipV = mxUtils.getValue(this.style, mxConstants.STYLE_FLIPV, 0) == 1;
	var bounds = new mxRectangle(rect.x, rect.y, rect.width, rect.height);
	var horizontal = this.isHorizontal();

	// East is default
	var shapeVertical = (this.direction == mxConstants.DIRECTION_NORTH ||
			this.direction == mxConstants.DIRECTION_SOUTH);
	var realHorizontal = horizontal == !shapeVertical;
	var realFlipH = !realHorizontal && flipH !=
		(this.direction == mxConstants.DIRECTION_SOUTH ||
		this.direction == mxConstants.DIRECTION_WEST);
	var realFlipV = realHorizontal && flipV !=
		(this.direction == mxConstants.DIRECTION_SOUTH ||
		this.direction == mxConstants.DIRECTION_WEST);

	// Shape is horizontal
	if (!shapeVertical)
	{
		var tmp = Math.min(bounds.height, start * this.scale);

		if (realFlipH || realFlipV)
		{
			bounds.y += bounds.height - tmp;
		}

		bounds.height = tmp;
	}
	else
	{
		var tmp = Math.min(bounds.width, start * this.scale);
		
		if (realFlipH || realFlipV)
		{
			bounds.x += bounds.width - tmp;	
		}

		bounds.width = tmp;
	}
	
	return bounds;
};

/**
 * Function: getGradientBounds
 * 
 * Returns the bounding box for the gradient box for this shape.
 */
mxSwimlane.prototype.getGradientBounds = function(c, x, y, w, h)
{
	var start = this.getTitleSize();
	
	if (this.isHorizontal())
	{
		return new mxRectangle(x, y, w, Math.min(start, h));
	}
	else
	{
		return new mxRectangle(x, y, Math.min(start, w), h);
	}
};

/**
 * Function: getSwimlaneArcSize
 * 
 * Returns the arcsize for the swimlane.
 */
mxSwimlane.prototype.getSwimlaneArcSize = function(w, h, start)
{
	if (mxUtils.getValue(this.style, mxConstants.STYLE_ABSOLUTE_ARCSIZE, 0) == '1')
	{
		return Math.min(w / 2, Math.min(h / 2, mxUtils.getValue(this.style,
			mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2));
	}
	else
	{
		var f = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE,
			mxConstants.RECTANGLE_ROUNDING_FACTOR * 100) / 100;

		return start * f * 3; 
	}
};

/**
 * Function: isHorizontal
 *
 * Paints the swimlane vertex shape.
 */
mxSwimlane.prototype.isHorizontal = function()
{
	return mxUtils.getValue(this.style, mxConstants.STYLE_HORIZONTAL, 1) == 1;
};

/**
 * Function: paintVertexShape
 *
 * Paints the swimlane vertex shape.
 */
mxSwimlane.prototype.paintVertexShape = function(c, x, y, w, h)
{
	if (!this.outline)
	{
		var start = this.getTitleSize();
		var fixedHeader = mxUtils.getValue(this.style,
			mxConstants.STYLE_FIXED_HEADER, this.fixedHeaderDefault);

		if (start == 0 && !fixedHeader)
		{
			return;
		}

		var r = 0;
		
		if (this.isHorizontal())
		{
			start = Math.min(start, h);
		}
		else
		{
			start = Math.min(start, w);
		}
		
		c.translate(x, y);
		
		if (!this.isRounded)
		{
			this.paintSwimlane(c, x, y, w, h, start);
		}
		else
		{
			r = this.getSwimlaneArcSize(w, h, start);
			r = Math.min(((this.isHorizontal()) ? h : w) - start, Math.min(start, r));
			this.paintRoundedSwimlane(c, x, y, w, h, start, r);
		}

		this.paintFooter(c, x, y, w, h, start, r);

		var sep = mxUtils.getValue(this.style, mxConstants.STYLE_SEPARATORCOLOR, mxConstants.NONE);
		this.paintSeparator(c, x, y, w, h, start, sep);

		if (this.image != null)
		{
			var bounds = this.getImageBounds(x, y, w, h);
			var clipPath = mxUtils.getValue(this.style, mxConstants.STYLE_CLIP_PATH, null);
			c.image(bounds.x - x, bounds.y - y, bounds.width, bounds.height,
					this.image, false, false, false, clipPath);
		}
		
		if (this.glass)
		{
			c.setShadow(false);

			if (this.isHorizontal())
			{
				this.paintGlassEffect(c, 0, 0, w, start, r);
			}
			else
			{
				this.paintTitleGlassEffect(c, 0, 0, start, h, r,
					mxConstants.DIRECTION_WEST);
			}
		}
	}
};

/**
 * Function: paintTitleGlassEffect
 *
 * Paints the glass effect for the title with the given bounds, where the
 * glass effect starts at the outer side of the title given by side
 * (<mxConstants.DIRECTION_NORTH>, <mxConstants.DIRECTION_EAST>,
 * <mxConstants.DIRECTION_SOUTH> or <mxConstants.DIRECTION_WEST>), as for a
 * rotated horizontal title.
 *
 * The glass effect is painted in a frame along the title (u along the title,
 * v inward from its outer side) and every point is mapped to the given side
 * instead of rotating the canvas, since some canvases (eg. <mxVsdxCanvas2D>)
 * can only rotate the whole shape.
 */
mxSwimlane.prototype.paintTitleGlassEffect = function(c, x, y, w, h, arc, side)
{
	var turns = (side == mxConstants.DIRECTION_EAST) ? 1 :
		((side == mxConstants.DIRECTION_SOUTH) ? 2 :
		((side == mxConstants.DIRECTION_WEST) ? 3 : 0));

	c.save();

	if (turns == 0)
	{
		this.paintGlassEffect(c, x, y, w, h, arc);
	}
	else
	{
		var vertical = turns != 2;
		var tw = (vertical) ? h : w;
		var th = (vertical) ? w : h;
		var dirs = [mxConstants.DIRECTION_NORTH, mxConstants.DIRECTION_EAST,
			mxConstants.DIRECTION_SOUTH, mxConstants.DIRECTION_WEST];

		// Same as rotating (u, v) by 90 degrees times turns around the center
		var mapX = function(u, v)
		{
			return (turns == 1) ? x + w - v : ((turns == 2) ? x + w - u : x + v);
		};

		var mapY = function(u, v)
		{
			return (turns == 1) ? y + u : ((turns == 2) ? y + h - v : y + h - u);
		};

		var mc = {handJiggle: c.handJiggle,
			setGradient: function(color1, color2, gx, gy, gw, gh, direction, alpha1, alpha2)
			{
				var x1 = mapX(gx, gy);
				var y1 = mapY(gx, gy);
				var x2 = mapX(gx + gw, gy + gh);
				var y2 = mapY(gx + gw, gy + gh);
				var index = mxUtils.indexOf(dirs, (direction != null) ?
					direction : mxConstants.DIRECTION_SOUTH);

				c.setGradient(color1, color2, Math.min(x1, x2), Math.min(y1, y2),
					Math.abs(x2 - x1), Math.abs(y2 - y1), (index >= 0) ?
					dirs[(index + turns) % 4] : direction, alpha1, alpha2);
			},
			begin: function()
			{
				c.begin();
			},
			moveTo: function(u, v)
			{
				c.moveTo(mapX(u, v), mapY(u, v));
			},
			lineTo: function(u, v)
			{
				c.lineTo(mapX(u, v), mapY(u, v));
			},
			quadTo: function(u1, v1, u2, v2)
			{
				c.quadTo(mapX(u1, v1), mapY(u1, v1), mapX(u2, v2), mapY(u2, v2));
			},
			curveTo: function(u1, v1, u2, v2, u3, v3)
			{
				c.curveTo(mapX(u1, v1), mapY(u1, v1), mapX(u2, v2),
					mapY(u2, v2), mapX(u3, v3), mapY(u3, v3));
			},
			close: function()
			{
				c.close();
			},
			fill: function()
			{
				c.fill();
			}
		};

		this.paintGlassEffect(mc, 0, 0, tw, th, arc);
	}

	c.restore();
};

/**
 * Function: configurePointerEvents
 *
 * Paints the swimlane vertex shape.
 */
mxSwimlane.prototype.configurePointerEvents = function(c)
{
	var events = true;
	var head = true;
	var body = true;
	
	if (this.style != null)
	{
		events = mxUtils.getValue(this.style, mxConstants.STYLE_POINTER_EVENTS, '1') == '1';
		head = mxUtils.getValue(this.style, mxConstants.STYLE_SWIMLANE_HEAD, 1) == 1;
		body = mxUtils.getValue(this.style, mxConstants.STYLE_SWIMLANE_BODY, 1) == 1;
	}
	if (events || head || body)
	{
		mxShape.prototype.configurePointerEvents.apply(this, arguments);
	}
};

/**
 * Function: paintSwimlane
 *
 * Paints the swimlane vertex shape.
 */
mxSwimlane.prototype.paintSwimlane = function(c, x, y, w, h, start)
{
	var fill = this.laneFill;
	var events = true;
	var line = true;
	var head = true;
	var body = true;
	
	if (this.style != null)
	{
		events = mxUtils.getValue(this.style, mxConstants.STYLE_POINTER_EVENTS, '1') == '1';
		line = mxUtils.getValue(this.style, mxConstants.STYLE_SWIMLANE_LINE, 1) == 1;
		head = mxUtils.getValue(this.style, mxConstants.STYLE_SWIMLANE_HEAD, 1) == 1;
		body = mxUtils.getValue(this.style, mxConstants.STYLE_SWIMLANE_BODY, 1) == 1;
	}

	if (this.isHorizontal())
	{
		c.begin();
		c.moveTo(0, start);
		c.lineTo(0, 0);
		c.lineTo(w, 0);
		c.lineTo(w, start);

		if (head)
		{
			c.fillAndStroke();
		}
		else
		{
			c.fill();
		}

		if (start < h)
		{
			if (fill == mxConstants.NONE || !events)
			{
				c.pointerEvents = false;
			}
			
			if (fill != mxConstants.NONE)
			{
				c.setFillColor(fill);
			}
			
			c.begin();
			c.moveTo(0, start);
			c.lineTo(0, h);
			c.lineTo(w, h);
			c.lineTo(w, start);

			if (body)
			{
				if (fill == mxConstants.NONE)
				{
					c.stroke();
				}
				else if (body)
				{
					c.fillAndStroke();
				}
			}
			else if (fill != mxConstants.NONE)
			{
				c.fill();
			}
		}
	}
	else
	{
		c.begin();
		c.moveTo(start, 0);
		c.lineTo(0, 0);
		c.lineTo(0, h);
		c.lineTo(start, h);

		if (head)
		{
			c.fillAndStroke();
		}
		else
		{
			c.fill();
		}

		if (start < w)
		{
			if (fill == mxConstants.NONE || !events)
			{
				c.pointerEvents = false;
			}
			
			if (fill != mxConstants.NONE)
			{
				c.setFillColor(fill);
			}
			
			c.begin();
			c.moveTo(start, 0);
			c.lineTo(w, 0);
			c.lineTo(w, h);
			c.lineTo(start, h);
			
			if (body)
			{
				if (fill == mxConstants.NONE)
				{
					c.stroke();
				}
				else if (body)
				{
					c.fillAndStroke();
				}
			}
			else if (fill != mxConstants.NONE)
			{
				c.fill();
			}
		}
	}
	
	if (line)
	{
		this.paintDivider(c, x, y, w, h, start, fill == mxConstants.NONE);
	}
};

/**
 * Function: paintRoundedSwimlane
 *
 * Paints the swimlane vertex shape.
 */
mxSwimlane.prototype.paintRoundedSwimlane = function(c, x, y, w, h, start, r)
{
	var fill = this.laneFill;
	var events = true;
	var line = true;
	var head = true;
	var body = true;
	
	if (this.style != null)
	{
		events = mxUtils.getValue(this.style, mxConstants.STYLE_POINTER_EVENTS, '1') == '1';
		line = mxUtils.getValue(this.style, mxConstants.STYLE_SWIMLANE_LINE, 1) == 1;
		head = mxUtils.getValue(this.style, mxConstants.STYLE_SWIMLANE_HEAD, 1) == 1;
		body = mxUtils.getValue(this.style, mxConstants.STYLE_SWIMLANE_BODY, 1) == 1;
	}

	if (this.isHorizontal())
	{
		c.begin();
		c.moveTo(w, start);
		c.lineTo(w, r);
		c.quadTo(w, 0, w - Math.min(w / 2, r), 0);
		c.lineTo(Math.min(w / 2, r), 0);
		c.quadTo(0, 0, 0, r);
		c.lineTo(0, start);

		if (head)
		{
			c.fillAndStroke();
		}
		else
		{
			c.fill();
		}

		if (start < h)
		{
			if (fill == mxConstants.NONE || !events)
			{
				c.pointerEvents = false;
			}
			
			if (fill != mxConstants.NONE)
			{
				c.setFillColor(fill);
			}
			
			c.begin();
			c.moveTo(0, start);
			c.lineTo(0, h - r);
			c.quadTo(0, h, Math.min(w / 2, r), h);
			c.lineTo(w - Math.min(w / 2, r), h);
			c.quadTo(w, h, w, h - r);
			c.lineTo(w, start);
			
			if (body)
			{
				if (fill == mxConstants.NONE)
				{
					c.stroke();
				}
				else if (body)
				{
					c.fillAndStroke();
				}
			}
			else if (fill != mxConstants.NONE)
			{
				c.fill();
			}
		}
	}
	else
	{
		c.begin();
		c.moveTo(start, 0);
		c.lineTo(r, 0);
		c.quadTo(0, 0, 0, Math.min(h / 2, r));
		c.lineTo(0, h - Math.min(h / 2, r));
		c.quadTo(0, h, r, h);
		c.lineTo(start, h);

		if (head)
		{
			c.fillAndStroke();
		}
		else
		{
			c.fill();
		}

		if (start < w)
		{
			if (fill == mxConstants.NONE || !events)
			{
				c.pointerEvents = false;
			}
			
			if (fill != mxConstants.NONE)
			{
				c.setFillColor(fill);
			}
			
			c.begin();
			c.moveTo(start, h);
			c.lineTo(w - r, h);
			c.quadTo(w, h, w, h - Math.min(h / 2, r));
			c.lineTo(w, Math.min(h / 2, r));
			c.quadTo(w, 0, w - r, 0);
			c.lineTo(start, 0);

			if (body)
			{
				if (fill == mxConstants.NONE)
				{
					c.stroke();
				}
				else if (body)
				{
					c.fillAndStroke();
				}
			}
			else if (fill != mxConstants.NONE)
			{
				c.fill();
			}
		}
	}

	if (line)
	{
		this.paintDivider(c, x, y, w, h, start, fill == mxConstants.NONE);
	}
};

/**
 * Function: paintFooter
 *
 * Paints the footer, a filled and bordered region at the end of the swimlane
 * opposite the title. The footer follows the rounded corners of the swimlane
 * when rounded (passing r = 0 for the non-rounded case), tracing the lane wall
 * exactly even when the footer is shorter than the arc radius. Supports both
 * horizontal and vertical orientations.
 */
mxSwimlane.prototype.paintFooter = function(c, x, y, w, h, start, r)
{
	var footer = this.getFooterSize();
	var horizontal = this.isHorizontal();
	var size = (horizontal) ? h : w;

	// Keeps the footer within the body so it never overlaps the title
	footer = Math.min(footer, size - start);

	if (footer <= 0)
	{
		return;
	}

	var fill = this.fill;

	// Reuses the title fill (the body may have switched to the lane fill) and
	// disables the shadow so the inner border does not cast one onto the body
	if (fill != null && fill != mxConstants.NONE)
	{
		c.setFillColor(fill);
	}

	c.setShadow(false);
	c.begin();

	if (horizontal)
	{
		var rr = Math.min(w / 2, r);

		if (footer >= r)
		{
			// Divider clears the corners: straight sides plus the full rounding
			c.moveTo(0, h - footer);
			c.lineTo(0, h - r);
			c.quadTo(0, h, rr, h);
			c.lineTo(w - rr, h);
			c.quadTo(w, h, w, h - r);
			c.lineTo(w, h - footer);
		}
		else
		{
			// Divider falls inside the corners: trace the lane wall (radius r)
			// from where its quadratic crosses y = h - footer (split at t)
			var t = 1 - Math.sqrt(footer / r);
			var px = rr * t * t;
			var bx = rr * t;
			c.moveTo(px, h - footer);
			c.quadTo(bx, h, rr, h);
			c.lineTo(w - rr, h);
			c.quadTo(w - bx, h, w - px, h - footer);
		}
	}
	else
	{
		var rr = Math.min(h / 2, r);

		if (footer >= r)
		{
			c.moveTo(w - footer, 0);
			c.lineTo(w - r, 0);
			c.quadTo(w, 0, w, rr);
			c.lineTo(w, h - rr);
			c.quadTo(w, h, w - r, h);
			c.lineTo(w - footer, h);
		}
		else
		{
			var t = 1 - Math.sqrt(footer / r);
			var py = rr * t * t;
			var by = rr * t;
			c.moveTo(w - footer, py);
			c.quadTo(w, by, w, rr);
			c.lineTo(w, h - rr);
			c.quadTo(w, h - by, w - footer, h - py);
		}
	}

	c.close();

	if (fill != null && fill != mxConstants.NONE)
	{
		c.fillAndStroke();
	}
	else
	{
		c.stroke();
	}
};

/**
 * Function: paintDivider
 *
 * Paints the divider between swimlane title and content area.
 */
mxSwimlane.prototype.paintDivider = function(c, x, y, w, h, start, shadow)
{
	if (start != 0)
	{
		if (!shadow)
		{
			c.setShadow(false);
		}

		c.begin();
		
		if (this.isHorizontal())
		{
			c.moveTo(0, start);
			c.lineTo(w, start);
		}
		else
		{
			c.moveTo(start, 0);
			c.lineTo(start, h);
		}

		c.stroke();
	}
};

/**
 * Function: paintSeparator
 *
 * Paints the vertical or horizontal separator line between swimlanes.
 */
mxSwimlane.prototype.paintSeparator = function(c, x, y, w, h, start, color)
{
	if (color != mxConstants.NONE)
	{
		c.setStrokeColor(color);
		c.setDashed(true);
		c.begin();
		
		if (this.isHorizontal())
		{
			c.moveTo(w, start);
			c.lineTo(w, h);
		}
		else
		{
			c.moveTo(start, 0);
			c.lineTo(w, 0);
		}
		
		c.stroke();
		c.setDashed(false);
	}
};

/**
 * Function: getImageBounds
 *
 * Paints the swimlane vertex shape.
 */
mxSwimlane.prototype.getImageBounds = function(x, y, w, h)
{
	if (this.isHorizontal())
	{
		return new mxRectangle(x + w - this.imageSize, y, this.imageSize, this.imageSize);
	}
	else
	{
		return new mxRectangle(x, y, this.imageSize, this.imageSize);
	}
};

;
// ---- mxgraph/src/shape/mxTriangle.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
/**
 * Class: mxTriangle
 * 
 * Implementation of the triangle shape.
 * 
 * Constructor: mxTriangle
 *
 * Constructs a new triangle shape.
 */
function mxTriangle()
{
	mxActor.call(this);
};

/**
 * Extends mxActor.
 */
mxUtils.extend(mxTriangle, mxActor);

/**
 * Function: isRoundable
 * 
 * Adds roundable support.
 */
mxTriangle.prototype.isRoundable = function()
{
	return true;
};

/**
 * Function: redrawPath
 *
 * Draws the path for this shape.
 */
mxTriangle.prototype.redrawPath = function(c, x, y, w, h)
{
	var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
	this.addPoints(c, [new mxPoint(0, 0), new mxPoint(w, 0.5 * h), new mxPoint(0, h)], this.isRounded, arcSize, true);
};

;
// ---- mxgraph/src/view/mxPerimeter.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
var mxPerimeter =
{
	/**
	 * Class: mxPerimeter
	 * 
	 * Provides various perimeter functions to be used in a style
	 * as the value of <mxConstants.STYLE_PERIMETER>. Perimeters for
	 * rectangle, circle, rhombus and triangle are available.
	 *
	 * Example:
	 * 
	 * (code)
	 * <add as="perimeter">mxPerimeter.RectanglePerimeter</add>
	 * (end)
	 * 
	 * Or programmatically:
	 * 
	 * (code)
	 * style[mxConstants.STYLE_PERIMETER] = mxPerimeter.RectanglePerimeter;
	 * (end)
	 * 
	 * When adding new perimeter functions, it is recommended to use the 
	 * mxPerimeter-namespace as follows:
	 * 
	 * (code)
	 * mxPerimeter.CustomPerimeter = function (bounds, vertex, next, orthogonal)
	 * {
	 *   var x = 0; // Calculate x-coordinate
	 *   var y = 0; // Calculate y-coordainte
	 *   
	 *   return new mxPoint(x, y);
	 * }
	 * (end)
	 * 
	 * The new perimeter should then be registered in the <mxStyleRegistry> as follows:
	 * (code)
	 * mxStyleRegistry.putValue('customPerimeter', mxPerimeter.CustomPerimeter);
	 * (end)
	 * 
	 * The custom perimeter above can now be used in a specific vertex as follows:
	 * 
	 * (code)
	 * model.setStyle(vertex, 'perimeter=customPerimeter');
	 * (end)
	 * 
	 * Note that the key of the <mxStyleRegistry> entry for the function should
	 * be used in string values, unless <mxGraphView.allowEval> is true, in
	 * which case you can also use mxPerimeter.CustomPerimeter for the value in
	 * the cell style above.
	 * 
	 * Or it can be used for all vertices in the graph as follows:
	 * 
	 * (code)
	 * var style = graph.getStylesheet().getDefaultVertexStyle();
	 * style[mxConstants.STYLE_PERIMETER] = mxPerimeter.CustomPerimeter;
	 * (end)
	 * 
	 * Note that the object can be used directly when programmatically setting
	 * the value, but the key in the <mxStyleRegistry> should be used when
	 * setting the value via a key, value pair in a cell style.
	 * 
	 * The parameters are explained in <RectanglePerimeter>.
	 * 
	 * Function: RectanglePerimeter
	 * 
	 * Describes a rectangular perimeter for the given bounds.
	 *
	 * Parameters:
	 * 
	 * bounds - <mxRectangle> that represents the absolute bounds of the
	 * vertex.
	 * vertex - <mxCellState> that represents the vertex.
	 * next - <mxPoint> that represents the nearest neighbour point on the
	 * given edge.
	 * orthogonal - Boolean that specifies if the orthogonal projection onto
	 * the perimeter should be returned. If this is false then the intersection
	 * of the perimeter and the line between the next and the center point is
	 * returned.
	 */
	RectanglePerimeter: function (bounds, vertex, next, orthogonal)
	{
		var cx = bounds.getCenterX();
		var cy = bounds.getCenterY();
		var dx = next.x - cx;
		var dy = next.y - cy;
		var alpha = Math.atan2(dy, dx);
		var p = new mxPoint(0, 0);
		var pi = Math.PI;
		var pi2 = Math.PI/2;
		var beta = pi2 - alpha;
		var t = Math.atan2(bounds.height, bounds.width);
		
		if (alpha < -pi + t || alpha > pi - t)
		{
			// Left edge
			p.x = bounds.x;
			p.y = cy - bounds.width * Math.tan(alpha) / 2;
		}
		else if (alpha < -t)
		{
			// Top Edge
			p.y = bounds.y;
			p.x = cx - bounds.height * Math.tan(beta) / 2;
		}
		else if (alpha < t)
		{
			// Right Edge
			p.x = bounds.x + bounds.width;
			p.y = cy + bounds.width * Math.tan(alpha) / 2;
		}
		else
		{
			// Bottom Edge
			p.y = bounds.y + bounds.height;
			p.x = cx + bounds.height * Math.tan(beta) / 2;
		}
		
		if (orthogonal)
		{
			if (next.x >= bounds.x &&
				next.x <= bounds.x + bounds.width)
			{
				p.x = next.x;
			}
			else if (next.y >= bounds.y &&
					   next.y <= bounds.y + bounds.height)
			{
				p.y = next.y;
			}
			if (next.x < bounds.x)
			{
				p.x = bounds.x;
			}
			else if (next.x > bounds.x + bounds.width)
			{
				p.x = bounds.x + bounds.width;
			}
			if (next.y < bounds.y)
			{
				p.y = bounds.y;
			}
			else if (next.y > bounds.y + bounds.height)
			{
				p.y = bounds.y + bounds.height;
			}
		}
		
		return p;
	},

	/**
	 * Function: EllipsePerimeter
	 * 
	 * Describes an elliptic perimeter. See <RectanglePerimeter>
	 * for a description of the parameters.
	 */
	EllipsePerimeter: function (bounds, vertex, next, orthogonal)
	{
		var x = bounds.x;
		var y = bounds.y;
		var a = bounds.width / 2;
		var b = bounds.height / 2;
		var cx = x + a;
		var cy = y + b;
		var px = next.x;
		var py = next.y;

		// Truncates the direction to whole model units, as the previous code
		// did with whole pixels at scale 1, so that the result does not
		// depend on the scale or translate of the view
		var view = (vertex != null) ? vertex.view : null;
		var s = (view != null) ? view.scale : 1;
		var dx = parseInt(mxUtils.unscale(px - cx, s));
		var dy = parseInt(mxUtils.unscale(py - cy, s));

		if (dx == 0 && dy != 0)
		{
			return new mxPoint(cx, cy + b * dy / Math.abs(dy));
		}
		else if (dx == 0 && dy == 0)
		{
			return new mxPoint(px, py);
		}

		if (orthogonal)
		{
			if (py >= y && py <= y + bounds.height)
			{
				var ty = py - cy;
				var tx = Math.sqrt(a*a*(1-(ty*ty)/(b*b))) || 0;
				
				if (px <= x)
				{
					tx = -tx;
				}
				
				return new mxPoint(cx+tx, py);
			}
			
			if (px >= x && px <= x + bounds.width)
			{
				var tx = px - cx;
				var ty = Math.sqrt(b*b*(1-(tx*tx)/(a*a))) || 0;
				
				if (py <= y)
				{
					ty = -ty;	
				}
				
				return new mxPoint(px, cy+ty);
			}
		}
		
		// Calculates the intersection on the side of the point relative to
		// the center, which avoids the loss of precision of the line equation
		// in absolute coordinates for large coordinates or steep directions
		var t = a * b / Math.sqrt(b * b * dx * dx + a * a * dy * dy);

		return new mxPoint(cx + t * dx, cy + t * dy);
	},

	/**
	 * Function: RhombusPerimeter
	 * 
	 * Describes a rhombus (aka diamond) perimeter. See <RectanglePerimeter>
	 * for a description of the parameters.
	 */
	RhombusPerimeter: function (bounds, vertex, next, orthogonal)
	{
		var x = bounds.x;
		var y = bounds.y;
		var w = bounds.width;
		var h = bounds.height;
		
		var cx = x + w / 2;
		var cy = y + h / 2;

		var px = next.x;
		var py = next.y;

		// Special case for intersecting the diamond's corners
		if (cx == px)
		{
			if (cy > py)
			{
				return new mxPoint(cx, y); // top
			}
			else
			{
				return new mxPoint(cx, y + h); // bottom
			}
		}
		else if (cy == py)
		{
			if (cx > px)
			{
				return new mxPoint(x, cy); // left
			}
			else
			{
				return new mxPoint(x + w, cy); // right
			}
		}
		
		var tx = cx;
		var ty = cy;
		
		if (orthogonal)
		{
			if (px >= x && px <= x + w)
			{
				tx = px;
			}
			else if (py >= y && py <= y + h)
			{
				ty = py;
			}
		}
		
		// In which quadrant will the intersection be?
		// set the slope and offset of the border line accordingly
		if (px < cx)
		{
			if (py < cy)
			{
				return mxUtils.intersection(px, py, tx, ty, cx, y, x, cy);
			}
			else
			{
				return mxUtils.intersection(px, py, tx, ty, cx, y + h, x, cy);
			}
		}
		else if (py < cy)
		{
			return mxUtils.intersection(px, py, tx, ty, cx, y, x + w, cy);
		}
		else
		{
			return mxUtils.intersection(px, py, tx, ty, cx, y + h, x + w, cy);
		}
	},
	
	/**
	 * Function: TrianglePerimeter
	 * 
	 * Describes a triangle perimeter. See <RectanglePerimeter>
	 * for a description of the parameters.
	 */
	TrianglePerimeter: function (bounds, vertex, next, orthogonal)
	{
		var direction = (vertex != null) ?
			vertex.style[mxConstants.STYLE_DIRECTION] : null;
		var vertical = direction == mxConstants.DIRECTION_NORTH ||
			direction == mxConstants.DIRECTION_SOUTH;

		var x = bounds.x;
		var y = bounds.y;
		var w = bounds.width;
		var h = bounds.height;
		
		var cx = x + w / 2;
		var cy = y + h / 2;
		
		var start = new mxPoint(x, y);
		var corner = new mxPoint(x + w, cy);
		var end = new mxPoint(x, y + h);
		
		if (direction == mxConstants.DIRECTION_NORTH)
		{
			start = end;
			corner = new mxPoint(cx, y);
			end = new mxPoint(x + w, y + h);
		}
		else if (direction == mxConstants.DIRECTION_SOUTH)
		{
			corner = new mxPoint(cx, y + h);
			end = new mxPoint(x + w, y);
		}
		else if (direction == mxConstants.DIRECTION_WEST)
		{
			start = new mxPoint(x + w, y);
			corner = new mxPoint(x, cy);
			end = new mxPoint(x + w, y + h);
		}

		var dx = next.x - cx;
		var dy = next.y - cy;

		var alpha = (vertical) ? Math.atan2(dx, dy) : Math.atan2(dy, dx);
		var t = (vertical) ? Math.atan2(w, h) : Math.atan2(h, w);
		
		var base = false;
		
		if (direction == mxConstants.DIRECTION_NORTH ||
			direction == mxConstants.DIRECTION_WEST)
		{
			base = alpha > -t && alpha < t;
		}
		else
		{
			base = alpha < -Math.PI + t || alpha > Math.PI - t;	
		}

		var result = null;			

		if (base)
		{
			if (orthogonal && ((vertical && next.x >= start.x && next.x <= end.x) ||
				(!vertical && next.y >= start.y && next.y <= end.y)))
			{
				if (vertical)
				{
					result = new mxPoint(next.x, start.y);
				}
				else
				{
					result = new mxPoint(start.x, next.y);
				}
			}
			else
			{
				if (direction == mxConstants.DIRECTION_NORTH)
				{
					result = new mxPoint(x + w / 2 + h * Math.tan(alpha) / 2,
						y + h);
				}
				else if (direction == mxConstants.DIRECTION_SOUTH)
				{
					result = new mxPoint(x + w / 2 - h * Math.tan(alpha) / 2,
						y);
				}
				else if (direction == mxConstants.DIRECTION_WEST)
				{
					result = new mxPoint(x + w, y + h / 2 +
						w * Math.tan(alpha) / 2);
				}
				else
				{
					result = new mxPoint(x, y + h / 2 -
						w * Math.tan(alpha) / 2);
				}
			}
		}
		else
		{
			if (orthogonal)
			{
				var pt = new mxPoint(cx, cy);
		
				if (next.y >= y && next.y <= y + h)
				{
					pt.x = (vertical) ? cx : (
						(direction == mxConstants.DIRECTION_WEST) ?
							x + w : x);
					pt.y = next.y;
				}
				else if (next.x >= x && next.x <= x + w)
				{
					pt.x = next.x;
					pt.y = (!vertical) ? cy : (
						(direction == mxConstants.DIRECTION_NORTH) ?
							y + h : y);
				}
				
				// Compute angle
				dx = next.x - pt.x;
				dy = next.y - pt.y;
				
				cx = pt.x;
				cy = pt.y;
			}

			if ((vertical && next.x <= x + w / 2) ||
				(!vertical && next.y <= y + h / 2))
			{
				result = mxUtils.intersection(next.x, next.y, cx, cy,
					start.x, start.y, corner.x, corner.y);
			}
			else
			{
				result = mxUtils.intersection(next.x, next.y, cx, cy,
					corner.x, corner.y, end.x, end.y);
			}
		}
		
		if (result == null)
		{
			result = new mxPoint(cx, cy);
		}
		
		return result;
	},
	
	/**
	 * Function: HexagonPerimeter
	 * 
	 * Describes a hexagon perimeter. See <RectanglePerimeter>
	 * for a description of the parameters.
	 */
	HexagonPerimeter: function (bounds, vertex, next, orthogonal)
	{
		// Computes the point in model units so that the result does
		// not depend on the scale or translate of the view
		var view = (vertex != null) ? vertex.view : null;
		var s = (view != null) ? view.scale : 1;
		var tr = (view != null) ? view.translate : new mxPoint();

		var pt = mxPerimeter.getHexagonPerimeterPoint(new mxRectangle(
			mxUtils.unscale(bounds.x, s, tr.x), mxUtils.unscale(bounds.y, s, tr.y),
			mxUtils.unscale(bounds.width, s), mxUtils.unscale(bounds.height, s)),
			vertex, new mxPoint(mxUtils.unscale(next.x, s, tr.x),
			mxUtils.unscale(next.y, s, tr.y)), orthogonal);

		return new mxPoint((pt.x + tr.x) * s, (pt.y + tr.y) * s);
	},

	/**
	 * Function: getHexagonPerimeterPoint
	 *
	 * Implements <HexagonPerimeter> for the given bounds and next point
	 * in model units.
	 */
	getHexagonPerimeterPoint: function (bounds, vertex, next, orthogonal)
	{
		var x = bounds.x;
		var y = bounds.y;
		var w = bounds.width;
		var h = bounds.height;

		var cx = bounds.getCenterX();
		var cy = bounds.getCenterY();
		var px = next.x;
		var py = next.y;
		var dx = px - cx;
		var dy = py - cy;
		var alpha = -Math.atan2(dy, dx);
		var pi = Math.PI;
		var pi2 = Math.PI / 2;

		var result = new mxPoint(cx, cy);

		var direction = (vertex != null) ? mxUtils.getValue(
				vertex.style, mxConstants.STYLE_DIRECTION,
				mxConstants.DIRECTION_EAST) : mxConstants.DIRECTION_EAST;
		var vertical = direction == mxConstants.DIRECTION_NORTH
				|| direction == mxConstants.DIRECTION_SOUTH;
		var a = new mxPoint();
		var b = new mxPoint();

		//Only consider corrects quadrants for the orthogonal case.
		if ((px < x) && (py < y) || (px < x) && (py > y + h)
				|| (px > x + w) && (py < y) || (px > x + w) && (py > y + h))
		{
			orthogonal = false;
		}

		if (orthogonal)
		{
			if (vertical)
			{
				//Special cases where intersects with hexagon corners
				if (px == cx)
				{
					if (py <= y)
					{
						return new mxPoint(cx, y);
					}
					else if (py >= y + h)
					{
						return new mxPoint(cx, y + h);
					}
				}
				else if (px < x)
				{
					if (py == y + h / 4)
					{
						return new mxPoint(x, y + h / 4);
					}
					else if (py == y + 3 * h / 4)
					{
						return new mxPoint(x, y + 3 * h / 4);
					}
				}
				else if (px > x + w)
				{
					if (py == y + h / 4)
					{
						return new mxPoint(x + w, y + h / 4);
					}
					else if (py == y + 3 * h / 4)
					{
						return new mxPoint(x + w, y + 3 * h / 4);
					}
				}
				else if (px == x)
				{
					if (py < cy)
					{
						return new mxPoint(x, y + h / 4);
					}
					else if (py > cy)
					{
						return new mxPoint(x, y + 3 * h / 4);
					}
				}
				else if (px == x + w)
				{
					if (py < cy)
					{
						return new mxPoint(x + w, y + h / 4);
					}
					else if (py > cy)
					{
						return new mxPoint(x + w, y + 3 * h / 4);
					}
				}
				if (py == y)
				{
					return new mxPoint(cx, y);
				}
				else if (py == y + h)
				{
					return new mxPoint(cx, y + h);
				}

				if (px < cx)
				{
					if ((py > y + h / 4) && (py < y + 3 * h / 4))
					{
						a = new mxPoint(x, y);
						b = new mxPoint(x, y + h);
					}
					else if (py < y + h / 4)
					{
						a = new mxPoint(x - Math.floor(0.5 * w), y
								+ Math.floor(0.5 * h));
						b = new mxPoint(x + w, y - Math.floor(0.25 * h));
					}
					else if (py > y + 3 * h / 4)
					{
						a = new mxPoint(x - Math.floor(0.5 * w), y
								+ Math.floor(0.5 * h));
						b = new mxPoint(x + w, y + Math.floor(1.25 * h));
					}
				}
				else if (px > cx)
				{
					if ((py > y + h / 4) && (py < y + 3 * h / 4))
					{
						a = new mxPoint(x + w, y);
						b = new mxPoint(x + w, y + h);
					}
					else if (py < y + h / 4)
					{
						a = new mxPoint(x, y - Math.floor(0.25 * h));
						b = new mxPoint(x + Math.floor(1.5 * w), y
								+ Math.floor(0.5 * h));
					}
					else if (py > y + 3 * h / 4)
					{
						a = new mxPoint(x + Math.floor(1.5 * w), y
								+ Math.floor(0.5 * h));
						b = new mxPoint(x, y + Math.floor(1.25 * h));
					}
				}

			}
			else
			{
				//Special cases where intersects with hexagon corners
				if (py == cy)
				{
					if (px <= x)
					{
						return new mxPoint(x, y + h / 2);
					}
					else if (px >= x + w)
					{
						return new mxPoint(x + w, y + h / 2);
					}
				}
				else if (py < y)
				{
					if (px == x + w / 4)
					{
						return new mxPoint(x + w / 4, y);
					}
					else if (px == x + 3 * w / 4)
					{
						return new mxPoint(x + 3 * w / 4, y);
					}
				}
				else if (py > y + h)
				{
					if (px == x + w / 4)
					{
						return new mxPoint(x + w / 4, y + h);
					}
					else if (px == x + 3 * w / 4)
					{
						return new mxPoint(x + 3 * w / 4, y + h);
					}
				}
				else if (py == y)
				{
					if (px < cx)
					{
						return new mxPoint(x + w / 4, y);
					}
					else if (px > cx)
					{
						return new mxPoint(x + 3 * w / 4, y);
					}
				}
				else if (py == y + h)
				{
					if (px < cx)
					{
						return new mxPoint(x + w / 4, y + h);
					}
					else if (py > cy)
					{
						return new mxPoint(x + 3 * w / 4, y + h);
					}
				}
				if (px == x)
				{
					return new mxPoint(x, cy);
				}
				else if (px == x + w)
				{
					return new mxPoint(x + w, cy);
				}

				if (py < cy)
				{
					if ((px > x + w / 4) && (px < x + 3 * w / 4))
					{
						a = new mxPoint(x, y);
						b = new mxPoint(x + w, y);
					}
					else if (px < x + w / 4)
					{
						a = new mxPoint(x - Math.floor(0.25 * w), y + h);
						b = new mxPoint(x + Math.floor(0.5 * w), y
								- Math.floor(0.5 * h));
					}
					else if (px > x + 3 * w / 4)
					{
						a = new mxPoint(x + Math.floor(0.5 * w), y
								- Math.floor(0.5 * h));
						b = new mxPoint(x + Math.floor(1.25 * w), y + h);
					}
				}
				else if (py > cy)
				{
					if ((px > x + w / 4) && (px < x + 3 * w / 4))
					{
						a = new mxPoint(x, y + h);
						b = new mxPoint(x + w, y + h);
					}
					else if (px < x + w / 4)
					{
						a = new mxPoint(x - Math.floor(0.25 * w), y);
						b = new mxPoint(x + Math.floor(0.5 * w), y
								+ Math.floor(1.5 * h));
					}
					else if (px > x + 3 * w / 4)
					{
						a = new mxPoint(x + Math.floor(0.5 * w), y
								+ Math.floor(1.5 * h));
						b = new mxPoint(x + Math.floor(1.25 * w), y);
					}
				}
			}

			var tx = cx;
			var ty = cy;

			if (px >= x && px <= x + w)
			{
				tx = px;
				
				if (py < cy)
				{
					ty = y + h;
				}
				else
				{
					ty = y;
				}
			}
			else if (py >= y && py <= y + h)
			{
				ty = py;
				
				if (px < cx)
				{
					tx = x + w;
				}
				else
				{
					tx = x;
				}
			}

			result = mxUtils.intersection(tx, ty, next.x, next.y, a.x, a.y, b.x, b.y);
		}
		else
		{
			if (vertical)
			{
				var beta = Math.atan2(h / 4, w / 2);

				//Special cases where intersects with hexagon corners
				if (alpha == beta)
				{
					return new mxPoint(x + w, y + Math.floor(0.25 * h));
				}
				else if (alpha == pi2)
				{
					return new mxPoint(x + Math.floor(0.5 * w), y);
				}
				else if (alpha == (pi - beta))
				{
					return new mxPoint(x, y + Math.floor(0.25 * h));
				}
				else if (alpha == -beta)
				{
					return new mxPoint(x + w, y + Math.floor(0.75 * h));
				}
				else if (alpha == (-pi2))
				{
					return new mxPoint(x + Math.floor(0.5 * w), y + h);
				}
				else if (alpha == (-pi + beta))
				{
					return new mxPoint(x, y + Math.floor(0.75 * h));
				}

				if ((alpha < beta) && (alpha > -beta))
				{
					a = new mxPoint(x + w, y);
					b = new mxPoint(x + w, y + h);
				}
				else if ((alpha > beta) && (alpha < pi2))
				{
					a = new mxPoint(x, y - Math.floor(0.25 * h));
					b = new mxPoint(x + Math.floor(1.5 * w), y
							+ Math.floor(0.5 * h));
				}
				else if ((alpha > pi2) && (alpha < (pi - beta)))
				{
					a = new mxPoint(x - Math.floor(0.5 * w), y
							+ Math.floor(0.5 * h));
					b = new mxPoint(x + w, y - Math.floor(0.25 * h));
				}
				else if (((alpha > (pi - beta)) && (alpha <= pi))
						|| ((alpha < (-pi + beta)) && (alpha >= -pi)))
				{
					a = new mxPoint(x, y);
					b = new mxPoint(x, y + h);
				}
				else if ((alpha < -beta) && (alpha > -pi2))
				{
					a = new mxPoint(x + Math.floor(1.5 * w), y
							+ Math.floor(0.5 * h));
					b = new mxPoint(x, y + Math.floor(1.25 * h));
				}
				else if ((alpha < -pi2) && (alpha > (-pi + beta)))
				{
					a = new mxPoint(x - Math.floor(0.5 * w), y
							+ Math.floor(0.5 * h));
					b = new mxPoint(x + w, y + Math.floor(1.25 * h));
				}
			}
			else
			{
				var beta = Math.atan2(h / 2, w / 4);

				//Special cases where intersects with hexagon corners
				if (alpha == beta)
				{
					return new mxPoint(x + Math.floor(0.75 * w), y);
				}
				else if (alpha == (pi - beta))
				{
					return new mxPoint(x + Math.floor(0.25 * w), y);
				}
				else if ((alpha == pi) || (alpha == -pi))
				{
					return new mxPoint(x, y + Math.floor(0.5 * h));
				}
				else if (alpha == 0)
				{
					return new mxPoint(x + w, y + Math.floor(0.5 * h));
				}
				else if (alpha == -beta)
				{
					return new mxPoint(x + Math.floor(0.75 * w), y + h);
				}
				else if (alpha == (-pi + beta))
				{
					return new mxPoint(x + Math.floor(0.25 * w), y + h);
				}

				if ((alpha > 0) && (alpha < beta))
				{
					a = new mxPoint(x + Math.floor(0.5 * w), y
							- Math.floor(0.5 * h));
					b = new mxPoint(x + Math.floor(1.25 * w), y + h);
				}
				else if ((alpha > beta) && (alpha < (pi - beta)))
				{
					a = new mxPoint(x, y);
					b = new mxPoint(x + w, y);
				}
				else if ((alpha > (pi - beta)) && (alpha < pi))
				{
					a = new mxPoint(x - Math.floor(0.25 * w), y + h);
					b = new mxPoint(x + Math.floor(0.5 * w), y
							- Math.floor(0.5 * h));
				}
				else if ((alpha < 0) && (alpha > -beta))
				{
					a = new mxPoint(x + Math.floor(0.5 * w), y
							+ Math.floor(1.5 * h));
					b = new mxPoint(x + Math.floor(1.25 * w), y);
				}
				else if ((alpha < -beta) && (alpha > (-pi + beta)))
				{
					a = new mxPoint(x, y + h);
					b = new mxPoint(x + w, y + h);
				}
				else if ((alpha < (-pi + beta)) && (alpha > -pi))
				{
					a = new mxPoint(x - Math.floor(0.25 * w), y);
					b = new mxPoint(x + Math.floor(0.5 * w), y
							+ Math.floor(1.5 * h));
				}
			}

			result = mxUtils.intersection(cx, cy, next.x, next.y, a.x, a.y, b.x, b.y);
		}
		
		if (result == null)
		{
			return new mxPoint(cx, cy);
		}
		
		return result;
	}
};

;
// ---- mxgraph/src/view/mxEdgeStyle.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
var mxEdgeStyle =
{
	/**
	 * Class: mxEdgeStyle
	 * 
	 * Provides various edge styles to be used as the values for
	 * <mxConstants.STYLE_EDGE> in a cell style.
	 *
	 * Example:
	 * 
	 * (code)
	 * var style = stylesheet.getDefaultEdgeStyle();
	 * style[mxConstants.STYLE_EDGE] = mxEdgeStyle.ElbowConnector;
	 * (end)
	 * 
	 * Sets the default edge style to <ElbowConnector>.
	 * 
	 * Custom edge style:
	 * 
	 * To write a custom edge style, a function must be added to the mxEdgeStyle
	 * object as follows:
	 * 
	 * (code)
	 * mxEdgeStyle.MyStyle = function(state, source, target, points, result)
	 * {
	 *   if (source != null && target != null)
	 *   {
	 *     var pt = new mxPoint(target.getCenterX(), source.getCenterY());
	 * 
	 *     if (mxUtils.contains(source, pt.x, pt.y))
	 *     {
	 *       pt.y = source.y + source.height;
	 *     }
	 * 
	 *     result.push(pt);
	 *   }
	 * };
	 * (end)
	 * 
	 * In the above example, a right angle is created using a point on the
	 * horizontal center of the target vertex and the vertical center of the source
	 * vertex. The code checks if that point intersects the source vertex and makes
	 * the edge straight if it does. The point is then added into the result array,
	 * which acts as the return value of the function.
	 *
	 * The new edge style should then be registered in the <mxStyleRegistry> as follows:
	 * (code)
	 * mxStyleRegistry.putValue('myEdgeStyle', mxEdgeStyle.MyStyle);
	 * (end)
	 * 
	 * The custom edge style above can now be used in a specific edge as follows:
	 * 
	 * (code)
	 * model.setStyle(edge, 'edgeStyle=myEdgeStyle');
	 * (end)
	 * 
	 * Note that the key of the <mxStyleRegistry> entry for the function should
	 * be used in string values, unless <mxGraphView.allowEval> is true, in
	 * which case you can also use mxEdgeStyle.MyStyle for the value in the
	 * cell style above.
	 * 
	 * Or it can be used for all edges in the graph as follows:
	 * 
	 * (code)
	 * var style = graph.getStylesheet().getDefaultEdgeStyle();
	 * style[mxConstants.STYLE_EDGE] = mxEdgeStyle.MyStyle;
	 * (end)
	 * 
	 * Note that the object can be used directly when programmatically setting
	 * the value, but the key in the <mxStyleRegistry> should be used when
	 * setting the value via a key, value pair in a cell style.
	 * 
	 * Function: EntityRelation
	 * 
	 * Implements an entity relation style for edges (as used in database
	 * schema diagrams). At the time the function is called, the result
	 * array contains a placeholder (null) for the first absolute point,
	 * that is, the point where the edge and source terminal are connected.
	 * The implementation of the style then adds all intermediate waypoints
	 * except for the last point, that is, the connection point between the
	 * edge and the target terminal. The first ant the last point in the
	 * result array are then replaced with mxPoints that take into account
	 * the terminal's perimeter and next point on the edge.
	 *
	 * Parameters:
	 * 
	 * state - <mxCellState> that represents the edge to be updated.
	 * source - <mxCellState> that represents the source terminal.
	 * target - <mxCellState> that represents the target terminal.
	 * points - List of relative control points.
	 * result - Array of <mxPoints> that represent the actual points of the
	 * edge.
	 */
	 EntityRelation: function(state, source, target, points, result)
	 {
		var view = state.view;
	 	var graph = view.graph;
	 	var segment = mxUtils.getValue(state.style,
	 			mxConstants.STYLE_SEGMENT,
	 			mxConstants.ENTITY_SEGMENT) * view.scale;
	 	
		var pts = state.absolutePoints;
		var p0 = pts[0];
		var pe = pts[pts.length-1];

		// Compares in model units so that the route does not depend on the scale or translate
		var isLess = function(a, b)
		{
			return mxUtils.unscale(a, view.scale, view.translate.x) <
				mxUtils.unscale(b, view.scale, view.translate.x);
		};

	 	var isSourceLeft = false;
	 	
	 	if (source != null)
	 	{
 			var sourceGeometry = graph.getCellGeometry(source.cell);
	
		 	if (sourceGeometry != null && sourceGeometry.relative)
		 	{
		 		isSourceLeft = sourceGeometry.x <= 0.5;
		 	}
		 	else if (target != null)
		 	{
		 		isSourceLeft = isLess((pe != null) ? pe.x : target.x + target.width, (p0 != null) ? p0.x : source.x);
		 	}
	 	}

		if (p0 != null)
		{
			source = new mxCellState();
			source.x = p0.x;
			source.y = p0.y;
		}
		else if (source != null)
		{
			var constraint = mxUtils.getPortConstraints(source, state, true, mxConstants.DIRECTION_MASK_NONE);
			
			if (constraint != mxConstants.DIRECTION_MASK_NONE && constraint != mxConstants.DIRECTION_MASK_WEST +
				mxConstants.DIRECTION_MASK_EAST)
			{
				isSourceLeft = constraint == mxConstants.DIRECTION_MASK_WEST;
			}
		}
		else
		{
			return;
		}
	 	
	 	var isTargetLeft = true;
	 	
	 	if (target != null)
	 	{
		 	var targetGeometry = graph.getCellGeometry(target.cell);
	
		 	if (targetGeometry != null && targetGeometry.relative)
		 	{
		 		isTargetLeft = targetGeometry.x <= 0.5;
		 	}
		 	else if (source != null)
		 	{
		 		isTargetLeft = isLess((p0 != null) ? p0.x : source.x + source.width, (pe != null) ? pe.x : target.x);
		 	}
	 	}
		
		if (pe != null)
		{
			target = new mxCellState();
			target.x = pe.x;
			target.y = pe.y;
		}
		else if (target != null)
	 	{
			var constraint = mxUtils.getPortConstraints(target, state, false, mxConstants.DIRECTION_MASK_NONE);

			if (constraint != mxConstants.DIRECTION_MASK_NONE && constraint != mxConstants.DIRECTION_MASK_WEST +
				mxConstants.DIRECTION_MASK_EAST)
			{
				isTargetLeft = constraint == mxConstants.DIRECTION_MASK_WEST;
			}
	 	}
		
		if (source != null && target != null)
		{
			var x0 = (isSourceLeft) ? source.x : source.x + source.width;
			var y0 = view.getRoutingCenterY(source);
			
			var xe = (isTargetLeft) ? target.x : target.x + target.width;
			var ye = view.getRoutingCenterY(target);
	
			var seg = segment;
	
			var dx = (isSourceLeft) ? -seg : seg;
			var dep = new mxPoint(x0 + dx, y0);
					
			dx = (isTargetLeft) ? -seg : seg;
			var arr = new mxPoint(xe + dx, ye);
			
			// Adds intermediate points if both go out on same side
			if (isSourceLeft == isTargetLeft)
			{
				var x = (isSourceLeft) ?
					Math.min(x0, xe)-segment :
					Math.max(x0, xe)+segment;
	
				result.push(new mxPoint(x, y0));
				result.push(new mxPoint(x, ye));
			}
			else if (isLess(dep.x, arr.x) == isSourceLeft)
			{
				var midY = y0 + (ye - y0) / 2;
	
				result.push(dep);
				result.push(new mxPoint(dep.x, midY));
				result.push(new mxPoint(arr.x, midY));
				result.push(arr);
			}
			else
			{
				result.push(dep);
				result.push(arr);
			}
		}
	 },

	 /**
	 * Function: Loop
	 * 
	 * Implements a self-reference, aka. loop.
	 */
	Loop: function(state, source, target, points, result)
	{
		var pts = state.absolutePoints;

		var p0 = pts[0];
		var pe = pts[pts.length-1];

		if (p0 != null && pe != null)
		{
			if (points != null && points.length > 0)
			{
				for (var i = 0; i < points.length; i++)
				{
					var pt = points[i];
					pt = state.view.transformControlPoint(state, pt);
					result.push(new mxPoint(pt.x, pt.y));
				}
			}

			return;
		}

		if (source != null)
		{
			var view = state.view;
			var graph = view.graph;
			var pt = (points != null && points.length > 0) ? points[0] : null;

			if (pt != null)
			{
				pt = view.transformControlPoint(state, pt);

				if (mxUtils.contains(source, pt.x, pt.y))
				{
					pt = null;
				}
			}

			var x = 0;
			var dx = 0;
			var y = 0;
			var dy = 0;

		 	var seg = mxUtils.getValue(state.style, mxConstants.STYLE_SEGMENT,
		 		graph.gridSize) * view.scale;
			var dir = mxUtils.getValue(state.style, mxConstants.STYLE_DIRECTION,
				mxConstants.DIRECTION_WEST);

			if (dir == mxConstants.DIRECTION_NORTH ||
				dir == mxConstants.DIRECTION_SOUTH)
			{
				x = view.getRoutingCenterX(source);
				dx = seg;
			}
			else
			{
				y = view.getRoutingCenterY(source);
				dy = seg;
			}

			if (pt == null ||
				pt.x < source.x ||
				pt.x > source.x + source.width)
			{
				if (pt != null)
				{
					x = pt.x;
					dy = Math.max(Math.abs(y - pt.y), dy);
				}
				else
				{
					if (dir == mxConstants.DIRECTION_NORTH)
					{
						y = source.y - 2 * dx;
					}
					else if (dir == mxConstants.DIRECTION_SOUTH)
					{
						y = source.y + source.height + 2 * dx;
					}
					else if (dir == mxConstants.DIRECTION_EAST)
					{
						x = source.x - 2 * dy;
					}
					else
					{
						x = source.x + source.width + 2 * dy;
					}
				}
			}
			else if (pt != null)
			{
				x = view.getRoutingCenterX(source);
				dx = Math.max(Math.abs(x - pt.x), dy);
				y = pt.y;
				dy = 0;
			}

			result.push(new mxPoint(x - dx, y - dy));
			result.push(new mxPoint(x + dx, y + dy));
		}
	},
	
	/**
	 * Function: ElbowConnector
	 * 
	 * Uses either <SideToSide> or <TopToBottom> depending on the horizontal
	 * flag in the cell style. <SideToSide> is used if horizontal is true or
	 * unspecified. See <EntityRelation> for a description of the
	 * parameters.
	 */
	ElbowConnector: function(state, source, target, points, result)
	{
		var pt = (points != null && points.length > 0) ? points[0] : null;

		var vertical = false;
		var horizontal = false;
		
		if (source != null && target != null)
		{
			if (pt != null)
			{
				var left = Math.min(source.x, target.x);
				var right = Math.max(source.x + source.width,
					target.x + target.width);
	
				var top = Math.min(source.y, target.y);
				var bottom = Math.max(source.y + source.height,
					target.y + target.height);

				pt = state.view.transformControlPoint(state, pt);
					
				vertical = pt.y < top || pt.y > bottom;
				horizontal = pt.x < left || pt.x > right;
			}
			else
			{
				var left = Math.max(source.x, target.x);
				var right = Math.min(source.x + source.width,
					target.x + target.width);
					
				vertical = left == right;
				
				if (!vertical)
				{
					var top = Math.max(source.y, target.y);
					var bottom = Math.min(source.y + source.height,
						target.y + target.height);
						
					horizontal = top == bottom;
				}
			}
		}

		if (!horizontal && (vertical ||
			state.style[mxConstants.STYLE_ELBOW] == mxConstants.ELBOW_VERTICAL))
		{
			mxEdgeStyle.TopToBottom(state, source, target, points, result);
		}
		else
		{
			mxEdgeStyle.SideToSide(state, source, target, points, result);
		}
	},

	/**
	 * Function: SideToSide
	 * 
	 * Implements a vertical elbow edge. See <EntityRelation> for a description
	 * of the parameters.
	 */
	SideToSide: function(state, source, target, points, result)
	{
		var view = state.view;
		var pt = (points != null && points.length > 0) ? points[0] : null;
		var pts = state.absolutePoints;
		var p0 = pts[0];
		var pe = pts[pts.length-1];
		
		if (pt != null)
		{
			pt = view.transformControlPoint(state, pt);
		}
		
		if (p0 != null)
		{
			source = new mxCellState();
			source.x = p0.x;
			source.y = p0.y;
		}
		
		if (pe != null)
		{
			target = new mxCellState();
			target.x = pe.x;
			target.y = pe.y;
		}
		
		if (source != null && target != null)
		{
			var l = Math.max(source.x, target.x);
			var r = Math.min(source.x + source.width,
							 target.x + target.width);
	
			var x = (pt != null) ? pt.x : mxEdgeStyle.roundScaled(
				r + (l - r) / 2, view.scale, view.translate.x);
	
			var y1 = view.getRoutingCenterY(source);
			var y2 = view.getRoutingCenterY(target);
	
			if (pt != null)
			{
				if (pt.y >= source.y && pt.y <= source.y + source.height)
				{
					y1 = pt.y;
				}
				
				if (pt.y >= target.y && pt.y <= target.y + target.height)
				{
					y2 = pt.y;
				}
			}
			
			if (!mxUtils.contains(target, x, y1) &&
				!mxUtils.contains(source, x, y1))
			{
				result.push(new mxPoint(x,  y1));
			}
	
			if (!mxUtils.contains(target, x, y2) &&
				!mxUtils.contains(source, x, y2))
			{
				result.push(new mxPoint(x, y2));
			}
	
			if (result.length == 1)
			{
				if (pt != null)
				{
					if (!mxUtils.contains(target, x, pt.y) &&
						!mxUtils.contains(source, x, pt.y))
					{
						result.push(new mxPoint(x, pt.y));
					}
				}
				else
				{	
					var t = Math.max(source.y, target.y);
					var b = Math.min(source.y + source.height,
							 target.y + target.height);
						 
					result.push(new mxPoint(x, t + (b - t) / 2));
				}
			}
		}
	},

	/**
	 * Function: TopToBottom
	 * 
	 * Implements a horizontal elbow edge. See <EntityRelation> for a
	 * description of the parameters.
	 */
	TopToBottom: function(state, source, target, points, result)
	{
		var view = state.view;
		var pt = (points != null && points.length > 0) ? points[0] : null;
		var pts = state.absolutePoints;
		var p0 = pts[0];
		var pe = pts[pts.length-1];
		
		if (pt != null)
		{
			pt = view.transformControlPoint(state, pt);
		}
		
		if (p0 != null)
		{
			source = new mxCellState();
			source.x = p0.x;
			source.y = p0.y;
		}
		
		if (pe != null)
		{
			target = new mxCellState();
			target.x = pe.x;
			target.y = pe.y;
		}

		if (source != null && target != null)
		{
			var t = Math.max(source.y, target.y);
			var b = Math.min(source.y + source.height,
							 target.y + target.height);
	
			var x = view.getRoutingCenterX(source);
			
			if (pt != null &&
				pt.x >= source.x &&
				pt.x <= source.x + source.width)
			{
				x = pt.x;
			}
			
			var y = (pt != null) ? pt.y : mxEdgeStyle.roundScaled(
				b + (t - b) / 2, view.scale, view.translate.y);
			
			if (!mxUtils.contains(target, x, y) &&
				!mxUtils.contains(source, x, y))
			{
				result.push(new mxPoint(x, y));						
			}
			
			if (pt != null &&
				pt.x >= target.x &&
				pt.x <= target.x + target.width)
			{
				x = pt.x;
			}
			else
			{
				x = view.getRoutingCenterX(target);
			}
			
			if (!mxUtils.contains(target, x, y) &&
				!mxUtils.contains(source, x, y))
			{
				result.push(new mxPoint(x, y));						
			}
			
			if (result.length == 1)
			{
				if (pt != null && result.length == 1)
				{
					if (!mxUtils.contains(target, pt.x, y) &&
						!mxUtils.contains(source, pt.x, y))
					{
						result.push(new mxPoint(pt.x, y));
					}
				}
				else
				{
					var l = Math.max(source.x, target.x);
					var r = Math.min(source.x + source.width,
							 target.x + target.width);
						 
					result.push(new mxPoint(l + (r - l) / 2, y));
				}
			}
		}
	},

	/**
	 * Function: SegmentConnector
	 * 
	 * Implements an orthogonal edge style. Use <mxEdgeSegmentHandler>
	 * as an interactive handler for this style.
	 * 
	 * state - <mxCellState> that represents the edge to be updated.
	 * sourceScaled - <mxCellState> that represents the source terminal.
	 * targetScaled - <mxCellState> that represents the target terminal.
	 * controlHints - List of relative control points.
	 * result - Array of <mxPoints> that represent the actual points of the
	 * edge.
	 */
	SegmentConnector: function(state, sourceScaled, targetScaled, controlHints, result)
	{
		// Creates array of all way- and terminalpoints in model units
		var s = state.view.scale;
		var tr = state.view.translate;
		var pts = mxEdgeStyle.scalePointArray(state.absolutePoints, s, tr);
		var source = mxEdgeStyle.scaleCellState(sourceScaled, s, tr);
		var target = mxEdgeStyle.scaleCellState(targetScaled, s, tr);
		var sourceChannel = mxEdgeStyle.getChannelBounds(state.view, sourceScaled, source, s, tr);
		var targetChannel = mxEdgeStyle.getChannelBounds(state.view, targetScaled, target, s, tr);
		var tol = 1;

		// Adds points in model units for precise collision checks
		var tempPoints = [];

		function addPoint(pt)
		{
			tempPoints.push(pt);
		};
		
		// Whether the first segment outgoing from the source end is horizontal
		var lastPushed = (result.length > 0 && result[0] != null) ?
			new mxPoint(mxUtils.unscale(result[0].x, s, tr.x),
			mxUtils.unscale(result[0].y, s, tr.y)) : null;
		var horizontal = true;
		var hint = null;
		
		// Adds waypoints only if outside of tolerance in model units so
		// that the result does not depend on the scale or translate
		function pushPoint(pt)
		{
			pt.x = Math.round(pt.x * 10) / 10;
			pt.y = Math.round(pt.y * 10) / 10;

			if (lastPushed == null || Math.abs(lastPushed.x - pt.x) >= tol || Math.abs(lastPushed.y - pt.y) >= tol)
			{
				result.push(new mxPoint((pt.x + tr.x) * s, (pt.y + tr.y) * s));
				lastPushed = pt;
			}
			
			return lastPushed;
		};

		// Adds the first point
		var pt = pts[0];
		
		if (pt == null && source != null)
		{
			pt = new mxPoint(state.view.getRoutingCenterX(source), state.view.getRoutingCenterY(source));
		}
		else if (pt != null)
		{
			pt = pt.clone();
		}
		
		var lastInx = pts.length - 1;

		// Adds the waypoints
		if (controlHints != null && controlHints.length > 0)
		{
			// Converts all hints and removes nulls
			var hints = [];
			
			for (var i = 0; i < controlHints.length; i++)
			{
				var tmp = state.view.transformControlPoint(state, controlHints[i], true);
				
				if (tmp != null)
				{
					hints.push(new mxPoint(mxUtils.unscale(tmp.x, 1, tr.x),
						mxUtils.unscale(tmp.y, 1, tr.y)));
				}
			}
			
			if (hints.length == 0)
			{
				return;
			}
			
			// Aligns source and target hint to fixed points
			if (pt != null && hints[0] != null)
			{
				if (Math.abs(hints[0].x - pt.x) < tol)
				{
					hints[0].x = pt.x;
				}
				
				if (Math.abs(hints[0].y - pt.y) < tol)
				{
					hints[0].y = pt.y;
				}
			}
			
			var pe = pts[lastInx];
			
			if (pe != null && hints[hints.length - 1] != null)
			{
				if (Math.abs(hints[hints.length - 1].x - pe.x) < tol)
				{
					hints[hints.length - 1].x = pe.x;
				}
				
				if (Math.abs(hints[hints.length - 1].y - pe.y) < tol)
				{
					hints[hints.length - 1].y = pe.y;
				}
			}
			
			hint = hints[0];

			var currentTerm = source;
			var currentChannel = sourceChannel;
			var currentPt = pts[0];
			var hozChan = false;
			var vertChan = false;
			var currentHint = hint;
			
			if (currentPt != null)
			{
				currentTerm = null;
			}
			
			// Check for alignment with fixed points and with channels
			// at source and target segments only
			for (var i = 0; i < 2; i++)
			{
				var fixedVertAlign = currentPt != null && currentPt.x == currentHint.x;
				var fixedHozAlign = currentPt != null && currentPt.y == currentHint.y;
				
				var inHozChan = currentTerm != null && (currentHint.y >= currentChannel.y &&
						currentHint.y <= currentChannel.y + currentChannel.height);
				var inVertChan = currentTerm != null && (currentHint.x >= currentChannel.x &&
						currentHint.x <= currentChannel.x + currentChannel.width);

				hozChan = fixedHozAlign || (currentPt == null && inHozChan);
				vertChan = fixedVertAlign || (currentPt == null && inVertChan);
				
				// If the current hint falls in both the hor and vert channels in the case
				// of a floating port, or if the hint is exactly co-incident with a 
				// fixed point, ignore the source and try to work out the orientation
				// from the target end
				if (i==0 && ((hozChan && vertChan) || (fixedVertAlign && fixedHozAlign)))
				{
				}
				else
				{
					if (currentPt != null && (!fixedHozAlign && !fixedVertAlign) && (inHozChan || inVertChan)) 
					{
						horizontal = inHozChan ? false : true;
						break;
					}
			
					if (vertChan || hozChan)
					{
						horizontal = hozChan;
						
						if (i == 1)
						{
							// Work back from target end
							horizontal = hints.length % 2 == 0 ? hozChan : vertChan;
						}
	
						break;
					}
				}
				
				currentTerm = target;
				currentChannel = targetChannel;
				currentPt = pts[lastInx];
				
				if (currentPt != null)
				{
					currentTerm = null;
				}
				
				currentHint = hints[hints.length - 1];
				
				if (fixedVertAlign && fixedHozAlign)
				{
					hints = hints.slice(1);
				}
			}

			if (horizontal && ((pts[0] != null && pts[0].y != hint.y) ||
				(pts[0] == null && source != null &&
				(hint.y < sourceChannel.y || hint.y > sourceChannel.y + sourceChannel.height))))
			{
				addPoint(new mxPoint(pt.x, hint.y));
			}
			else if (!horizontal && ((pts[0] != null && pts[0].x != hint.x) ||
					(pts[0] == null && source != null &&
					(hint.x < sourceChannel.x || hint.x > sourceChannel.x + sourceChannel.width))))
			{
				addPoint(new mxPoint(hint.x, pt.y));
			}
			
			if (horizontal)
			{
				pt.y = hint.y;
			}
			else
			{
				pt.x = hint.x;
			}
		
			for (var i = 0; i < hints.length; i++)
			{
				horizontal = !horizontal;
				hint = hints[i];
				
//				mxLog.show();
//				mxLog.debug('hint', i, hint.x, hint.y);
				
				if (horizontal)
				{
					pt.y = hint.y;
				}
				else
				{
					pt.x = hint.x;
				}
		
				addPoint(pt.clone());
			}
		}
		else
		{
			hint = pt;
			// FIXME: First click in connect preview toggles orientation
			horizontal = true;
		}

		// Adds the last point
		pt = pts[lastInx];

		if (pt == null && target != null)
		{
			pt = new mxPoint(state.view.getRoutingCenterX(target), state.view.getRoutingCenterY(target));
		}
		
		if (pt != null)
		{
			if (hint != null)
			{
				if (horizontal && ((pts[lastInx] != null && pts[lastInx].y != hint.y) ||
					(pts[lastInx] == null && target != null &&
					(hint.y < targetChannel.y || hint.y > targetChannel.y + targetChannel.height))))
				{
					addPoint(new mxPoint(pt.x, hint.y));
				}
				else if (!horizontal && ((pts[lastInx] != null && pts[lastInx].x != hint.x) ||
						(pts[lastInx] == null && target != null &&
						(hint.x < targetChannel.x || hint.x > targetChannel.x + targetChannel.width))))
				{
					addPoint(new mxPoint(hint.x, pt.y));
				}
			}
		}
		
		// Keeps bends inside the shape for self-loops with innerLoopWaypoints
		if (sourceScaled == null || sourceScaled != targetScaled ||
			mxUtils.getValue(state.style, 'innerLoopWaypoints', '0') != '1')
		{
			// Removes bends inside the source terminal
			if (pts[0] == null && source != null)
			{
				while (tempPoints.length > 0 && tempPoints[0] != null &&
					mxUtils.contains(sourceChannel, tempPoints[0].x, tempPoints[0].y))
				{
					tempPoints.splice(0, 1);
				}
			}

			// Removes bends inside the target terminal
			if (pts[lastInx] == null && target != null)
			{
				while (tempPoints.length > 0 && tempPoints[tempPoints.length - 1] != null &&
					mxUtils.contains(targetChannel, tempPoints[tempPoints.length - 1].x, tempPoints[tempPoints.length - 1].y))
				{
					tempPoints.splice(tempPoints.length - 1, 1);
				}
			}
		}
		
		// Scales and smoothens edges
		for (var i = 0; i < tempPoints.length; i++)
		{
			pushPoint(tempPoints[i]);
		}
		
		// Removes last point if inside tolerance with end point
		// using model units as pe is in model units
		if (pe != null && result[result.length - 1] != null &&
			Math.abs(pe.x - mxUtils.unscale(result[result.length - 1].x, s, tr.x)) <= tol &&
			Math.abs(pe.y - mxUtils.unscale(result[result.length - 1].y, s, tr.y)) <= tol)
		{
			result.splice(result.length - 1, 1);
			
			// Lines up second last point in result with end point
			if (result[result.length - 1] != null)
			{
				if (Math.abs(mxUtils.unscale(result[result.length - 1].x, s, tr.x) - pe.x) < tol)
				{
					result[result.length - 1].x = (pe.x + tr.x) * s;
				}
				
				if (Math.abs(mxUtils.unscale(result[result.length - 1].y, s, tr.y) - pe.y) < tol)
				{
					result[result.length - 1].y = (pe.y + tr.y) * s;
				}
			}
		}
	},
	
	orthBuffer: 10,
	
	orthPointsFallback: true,

	dirVectors: [ [ -1, 0 ],
			[ 0, -1 ], [ 1, 0 ], [ 0, 1 ], [ -1, 0 ], [ 0, -1 ], [ 1, 0 ] ],

	wayPoints1: [ [ 0, 0], [ 0, 0],  [ 0, 0], [ 0, 0], [ 0, 0],  [ 0, 0],
	              [ 0, 0],  [ 0, 0], [ 0, 0],  [ 0, 0], [ 0, 0],  [ 0, 0] ],

	routePatterns: [
		[ [ 513, 2308, 2081, 2562 ], [ 513, 1090, 514, 2184, 2114, 2561 ],
			[ 513, 1090, 514, 2564, 2184, 2562 ],
			[ 513, 2308, 2561, 1090, 514, 2568, 2308 ] ],
	[ [ 514, 1057, 513, 2308, 2081, 2562 ], [ 514, 2184, 2114, 2561 ],
			[ 514, 2184, 2562, 1057, 513, 2564, 2184 ],
			[ 514, 1057, 513, 2568, 2308, 2561 ] ],
	[ [ 1090, 514, 1057, 513, 2308, 2081, 2562 ], [ 2114, 2561 ],
			[ 1090, 2562, 1057, 513, 2564, 2184 ],
			[ 1090, 514, 1057, 513, 2308, 2561, 2568 ] ],
	[ [ 2081, 2562 ], [ 1057, 513, 1090, 514, 2184, 2114, 2561 ],
			[ 1057, 513, 1090, 514, 2184, 2562, 2564 ],
			[ 1057, 2561, 1090, 514, 2568, 2308 ] ] ],
	
	inlineRoutePatterns: [
			[ null, [ 2114, 2568 ], null, null ],
			[ null, [ 514, 2081, 2114, 2568 ] , null, null ],
			[ null, [ 2114, 2561 ], null, null ],
			[ [ 2081, 2562 ], [ 1057, 2114, 2568 ],
					[ 2184, 2562 ],
					null ] ],
	vertexSeperations: [],

	limits: [
	       [ 0, 0, 0, 0, 0, 0, 0, 0, 0 ],
	       [ 0, 0, 0, 0, 0, 0, 0, 0, 0 ] ],

	LEFT_MASK: 32,

	TOP_MASK: 64,

	RIGHT_MASK: 128,

	BOTTOM_MASK: 256,

	LEFT: 1,

	TOP: 2,

	RIGHT: 4,

	BOTTOM: 8,

	// TODO remove magic numbers
	SIDE_MASK: 480,
	//mxEdgeStyle.LEFT_MASK | mxEdgeStyle.TOP_MASK | mxEdgeStyle.RIGHT_MASK
	//| mxEdgeStyle.BOTTOM_MASK,

	CENTER_MASK: 512,

	SOURCE_MASK: 1024,

	TARGET_MASK: 2048,

	VERTEX_MASK: 3072,
	// mxEdgeStyle.SOURCE_MASK | mxEdgeStyle.TARGET_MASK,
	
	getJettySize: function(state, isSource)
	{
		var value = mxUtils.getValue(state.style, (isSource) ? mxConstants.STYLE_SOURCE_JETTY_SIZE :
			mxConstants.STYLE_TARGET_JETTY_SIZE, mxUtils.getValue(state.style,
					mxConstants.STYLE_JETTY_SIZE, mxEdgeStyle.orthBuffer));
		
		if (value == 'auto')
		{
			// Computes the automatic jetty size
			var type = mxUtils.getValue(state.style, (isSource) ? mxConstants.STYLE_STARTARROW : mxConstants.STYLE_ENDARROW, mxConstants.NONE);
			
			if (type != mxConstants.NONE)
			{
				var size = mxUtils.getNumber(state.style, (isSource) ? mxConstants.STYLE_STARTSIZE : mxConstants.STYLE_ENDSIZE, mxConstants.DEFAULT_MARKERSIZE);
				value = Math.max(2, Math.ceil((size + mxEdgeStyle.orthBuffer) / mxEdgeStyle.orthBuffer)) * mxEdgeStyle.orthBuffer;
			}
			else
			{
				value = 2 * mxEdgeStyle.orthBuffer;
			}
		}
		
		return value;
	},
	
	/**
	 * Function: roundScaled
	 * 
	 * Rounds the given scaled coordinate to an integer in model units and
	 * returns the scaled result so that it does not depend on the scale or
	 * translate of the view.
	 * 
	 * Parameters:
	 * 
	 * value - Scaled coordinate to be rounded.
	 * scale - Scale of the view.
	 * translate - Translate of the view along the axis of the coordinate.
	 */
	roundScaled: function(value, scale, translate)
	{
		return (Math.round(mxUtils.unscale(value, scale, translate)) + translate) * scale;
	},

	/**
	 * Function: scalePointArray
	 * 
	 * Scales an array of <mxPoint>
	 * 
	 * Parameters:
	 * 
	 * points - array of <mxPoint> to scale
	 * scale - the scaling to divide by
	 * translate - optional <mxPoint> to subtract after scaling
	 * 
	 */
	scalePointArray: function(points, scale, translate)
	{
		var result = [];
		var tx = (translate != null) ? translate.x : 0;
		var ty = (translate != null) ? translate.y : 0;

		if (points != null)
		{
			for (var i = 0; i < points.length; i++)
			{
				if (points[i] != null)
				{
					var pt = new mxPoint(Math.round(mxUtils.unscale(points[i].x, scale, tx) * 10) / 10,
										Math.round(mxUtils.unscale(points[i].y, scale, ty) * 10) / 10);
					result[i] = pt;
				}
				else
				{
					result[i] = null;
				}
			}
		}
		else
		{
			result = null;
		}
		
		return result;
	},
	
	/**
	 * Function: scaleCellState
	 * 
	 * Scales an <mxCellState>
	 * 
	 * Parameters:
	 * 
	 * state - <mxCellState> to scale
	 * scale - the scaling to divide by
	 * translate - optional <mxPoint> to subtract after scaling
	 * 
	 */
	/**
	 * Function: getChannelBounds
	 *
	 * Returns the channel bounds of the given terminal in model units (see
	 * <mxGraphView.getChannelBounds>), or the given scaled state if they are
	 * the bounds of the terminal.
	 */
	getChannelBounds: function(view, state, scaled, scale, translate)
	{
		var bounds = (state != null) ? view.getChannelBounds(state) : null;

		if (bounds != null && bounds != state)
		{
			var tx = (translate != null) ? translate.x : 0;
			var ty = (translate != null) ? translate.y : 0;

			return new mxRectangle(Math.round(mxUtils.unscale(bounds.x, scale, tx) * 10) / 10,
				Math.round(mxUtils.unscale(bounds.y, scale, ty) * 10) / 10,
				Math.round(mxUtils.unscale(bounds.width, scale) * 10) / 10,
				Math.round(mxUtils.unscale(bounds.height, scale) * 10) / 10);
		}

		return scaled;
	},

	scaleCellState: function(state, scale, translate)
	{
		var result = null;

		if (state != null)
		{
			var tx = (translate != null) ? translate.x : 0;
			var ty = (translate != null) ? translate.y : 0;
			result = state.clone();
			result.setRect(Math.round(mxUtils.unscale(state.x, scale, tx) * 10) / 10,
							Math.round(mxUtils.unscale(state.y, scale, ty) * 10) / 10,
							Math.round(mxUtils.unscale(state.width, scale) * 10) / 10,
							Math.round(mxUtils.unscale(state.height, scale) * 10) / 10);
		}
		else
		{
			result = null;
		}
		
		return result;
	},

	/**
	 * Function: OrthConnector
	 * 
	 * Implements a local orthogonal router between the given
	 * cells.
	 * 
	 * Parameters:
	 * 
	 * state - <mxCellState> that represents the edge to be updated.
	 * sourceScaled - <mxCellState> that represents the source terminal.
	 * targetScaled - <mxCellState> that represents the target terminal.
	 * controlHints - List of relative control points.
	 * result - Array of <mxPoints> that represent the actual points of the
	 * edge.
	 * 
	 */
	OrthConnector: function(state, sourceScaled, targetScaled, controlHints, result)
	{
		var graph = state.view.graph;

		var pts = mxEdgeStyle.scalePointArray(state.absolutePoints, state.view.scale, state.view.translate);
		var source = mxEdgeStyle.scaleCellState(sourceScaled, state.view.scale, state.view.translate);
		var target = mxEdgeStyle.scaleCellState(targetScaled, state.view.scale, state.view.translate);

		var p0 = pts[0];
		var pe = pts[pts.length-1];
		
		var sourceX = source != null ? source.x : p0.x;
		var sourceY = source != null ? source.y : p0.y;
		var sourceWidth = source != null ? source.width : 1;
		var sourceHeight = source != null ? source.height : 1;
		
		var targetX = target != null ? target.x : pe.x;
		var targetY = target != null ? target.y : pe.y;
		var targetWidth = target != null ? target.width : 1;
		var targetHeight = target != null ? target.height : 1;

		var sourceBuffer = mxEdgeStyle.getJettySize(state, true);
		var targetBuffer = mxEdgeStyle.getJettySize(state, false);
		
		//console.log('sourceBuffer', sourceBuffer);
		//console.log('targetBuffer', targetBuffer);
		// Workaround for loop routing within buffer zone
		if (source != null && target == source)
		{
			targetBuffer = Math.max(sourceBuffer, targetBuffer);
			sourceBuffer = targetBuffer;
		}
		
		var totalBuffer = targetBuffer + sourceBuffer;
		// console.log('totalBuffer', totalBuffer);
		var tooShort = false;
		
		// Checks minimum distance for fixed points and falls back to segment connector
		if (p0 != null && pe != null)
		{
			var dx = pe.x - p0.x;
			var dy = pe.y - p0.y;
			
			tooShort = dx * dx + dy * dy < totalBuffer * totalBuffer;
		}

		if (tooShort || (mxEdgeStyle.orthPointsFallback && (controlHints != null &&
				controlHints.length > 0)))
		{
			mxEdgeStyle.SegmentConnector(state, sourceScaled, targetScaled, controlHints, result);
			
			return;
		}

		// Determine the side(s) of the source and target vertices
		// that the edge may connect to
		// portConstraint [source, target]
		var portConstraint = [mxConstants.DIRECTION_MASK_ALL, mxConstants.DIRECTION_MASK_ALL];
		var rotation = 0;
		
		if (source != null)
		{
			portConstraint[0] = mxUtils.getPortConstraints(source, state, true, 
					mxConstants.DIRECTION_MASK_ALL);
			rotation = mxUtils.getValue(source.style, mxConstants.STYLE_ROTATION, 0);
			
			//console.log('source rotation', rotation);
			
			if (rotation != 0)
			{
				var newRect = mxUtils.getBoundingBox(new mxRectangle(sourceX, sourceY, sourceWidth, sourceHeight), rotation);
				sourceX = newRect.x; 
				sourceY = newRect.y;
				sourceWidth = newRect.width;
				sourceHeight = newRect.height;
			}
		}

		if (target != null)
		{
			portConstraint[1] = mxUtils.getPortConstraints(target, state, false,
				mxConstants.DIRECTION_MASK_ALL);
			rotation = mxUtils.getValue(target.style, mxConstants.STYLE_ROTATION, 0);
			
			//console.log('target rotation', rotation);

			if (rotation != 0)
			{
				var newRect = mxUtils.getBoundingBox(new mxRectangle(targetX, targetY, targetWidth, targetHeight), rotation);
				targetX = newRect.x;
				targetY = newRect.y;
				targetWidth = newRect.width;
				targetHeight = newRect.height;
			}
		}

		//console.log('source' , sourceX, sourceY, sourceWidth, sourceHeight);
		//console.log('targetX' , targetX, targetY, targetWidth, targetHeight);
		
		if (sourceWidth == 0 || sourceHeight == 0 ||
			targetWidth == 0 || targetHeight == 0)
		{
			return;
		}

		var dir = [0, 0];

		// Work out which faces of the vertices present against each other
		// in a way that would allow a 3-segment connection if port constraints
		// permitted.
		// geo -> [source, target] [x, y, width, height]
		var geo = [ [sourceX, sourceY, sourceWidth, sourceHeight] ,
		            [targetX, targetY, targetWidth, targetHeight] ];
		var buffer = [sourceBuffer, targetBuffer];

		for (var i = 0; i < 2; i++)
		{
			mxEdgeStyle.limits[i][1] = geo[i][0] - buffer[i];
			mxEdgeStyle.limits[i][2] = geo[i][1] - buffer[i];
			mxEdgeStyle.limits[i][4] = geo[i][0] + geo[i][2] + buffer[i];
			mxEdgeStyle.limits[i][8] = geo[i][1] + geo[i][3] + buffer[i];
		}
		
		// Work out which quad the target is in
		var sourceCenX = geo[0][0] + geo[0][2] / 2.0;
		var sourceCenY = geo[0][1] + geo[0][3] / 2.0;
		var targetCenX = geo[1][0] + geo[1][2] / 2.0;
		var targetCenY = geo[1][1] + geo[1][3] / 2.0;
		
		var dx = sourceCenX - targetCenX;
		var dy = sourceCenY - targetCenY;

		var quad = 0;

		// 0 | 1
		// -----
		// 3 | 2
		
		if (dx < 0)
		{
			if (dy < 0)
			{
				quad = 2;
			}
			else
			{
				quad = 1;
			}
		}
		else
		{
			if (dy <= 0)
			{
				quad = 3;
				
				// Special case on x = 0 and negative y
				if (dx == 0)
				{
					quad = 2;
				}
			}
		}

		//console.log('quad', quad);

		// Check for connection constraints
		var currentTerm = null;
		
		if (source != null)
		{
			currentTerm = p0;
		}

		var constraint = [ [0.5, 0.5], [0.5, 0.5] ];

		// The only assumed cases for the below is an unattached end, source/target has no dims in that case.
		if (!source) constraint[0] = [0, 0];   // use top-left corner (= exact p0)
		if (!target) constraint[1] = [0, 0];   // use top-left corner (= exact pe)

		for (var i = 0; i < 2; i++)
		{
			if (currentTerm != null)
			{
				constraint[i][0] = (currentTerm.x - geo[i][0]) / geo[i][2];
				
				if (Math.abs(currentTerm.x - geo[i][0]) <= 1)
				{
					dir[i] = mxConstants.DIRECTION_MASK_WEST;
				}
				else if (Math.abs(currentTerm.x - geo[i][0] - geo[i][2]) <= 1)
				{
					dir[i] = mxConstants.DIRECTION_MASK_EAST;
				}

				constraint[i][1] = (currentTerm.y - geo[i][1]) / geo[i][3];

				if (Math.abs(currentTerm.y - geo[i][1]) <= 1)
				{
					dir[i] = mxConstants.DIRECTION_MASK_NORTH;
				}
				else if (Math.abs(currentTerm.y - geo[i][1] - geo[i][3]) <= 1)
				{
					dir[i] = mxConstants.DIRECTION_MASK_SOUTH;
				}
			}

			currentTerm = null;
			
			if (target != null)
			{
				currentTerm = pe;
			}
		}

		var sourceTopDist = geo[0][1] - (geo[1][1] + geo[1][3]);
		var sourceLeftDist = geo[0][0] - (geo[1][0] + geo[1][2]);
		var sourceBottomDist = geo[1][1] - (geo[0][1] + geo[0][3]);
		var sourceRightDist = geo[1][0] - (geo[0][0] + geo[0][2]);

		mxEdgeStyle.vertexSeperations[1] = Math.max(sourceLeftDist - totalBuffer, 0);
		mxEdgeStyle.vertexSeperations[2] = Math.max(sourceTopDist - totalBuffer, 0);
		mxEdgeStyle.vertexSeperations[4] = Math.max(sourceBottomDist - totalBuffer, 0);
		mxEdgeStyle.vertexSeperations[3] = Math.max(sourceRightDist - totalBuffer, 0);
				
		//==============================================================
		// Start of source and target direction determination

		// Work through the preferred orientations by relative positioning
		// of the vertices and list them in preferred and available order
		
		var dirPref = [];
		var horPref = [];
		var vertPref = [];

		horPref[0] = (sourceLeftDist >= sourceRightDist) ? mxConstants.DIRECTION_MASK_WEST
				: mxConstants.DIRECTION_MASK_EAST;
		vertPref[0] = (sourceTopDist >= sourceBottomDist) ? mxConstants.DIRECTION_MASK_NORTH
				: mxConstants.DIRECTION_MASK_SOUTH;

		horPref[1] = mxUtils.reversePortConstraints(horPref[0]);
		vertPref[1] = mxUtils.reversePortConstraints(vertPref[0]);
		
		var preferredHorizDist = sourceLeftDist >= sourceRightDist ? sourceLeftDist
				: sourceRightDist;
		var preferredVertDist = sourceTopDist >= sourceBottomDist ? sourceTopDist
				: sourceBottomDist;

		var prefOrdering = [ [0, 0] , [0, 0] ];
		var preferredOrderSet = false;

		// If the preferred port isn't available, switch it
		for (var i = 0; i < 2; i++)
		{
			if (dir[i] != 0x0)
			{
				continue;
			}

			if ((horPref[i] & portConstraint[i]) == 0)
			{
				horPref[i] = mxUtils.reversePortConstraints(horPref[i]);
			}

			if ((vertPref[i] & portConstraint[i]) == 0)
			{
				vertPref[i] = mxUtils
						.reversePortConstraints(vertPref[i]);
			}

			prefOrdering[i][0] = vertPref[i];
			prefOrdering[i][1] = horPref[i];
		}

		if (preferredVertDist > 0
				&& preferredHorizDist > 0)
		{
			// Possibility of two segment edge connection
			if (((horPref[0] & portConstraint[0]) > 0)
					&& ((vertPref[1] & portConstraint[1]) > 0))
			{
				prefOrdering[0][0] = horPref[0];
				prefOrdering[0][1] = vertPref[0];
				prefOrdering[1][0] = vertPref[1];
				prefOrdering[1][1] = horPref[1];
				preferredOrderSet = true;
			}
			else if (((vertPref[0] & portConstraint[0]) > 0)
					&& ((horPref[1] & portConstraint[1]) > 0))
			{
				prefOrdering[0][0] = vertPref[0];
				prefOrdering[0][1] = horPref[0];
				prefOrdering[1][0] = horPref[1];
				prefOrdering[1][1] = vertPref[1];
				preferredOrderSet = true;
			}
		}
		
		if (preferredVertDist > 0 && !preferredOrderSet)
		{
			prefOrdering[0][0] = vertPref[0];
			prefOrdering[0][1] = horPref[0];
			prefOrdering[1][0] = vertPref[1];
			prefOrdering[1][1] = horPref[1];
			preferredOrderSet = true;

		}
		
		if (preferredHorizDist > 0 && !preferredOrderSet)
		{
			prefOrdering[0][0] = horPref[0];
			prefOrdering[0][1] = vertPref[0];
			prefOrdering[1][0] = horPref[1];
			prefOrdering[1][1] = vertPref[1];
			preferredOrderSet = true;
		}

		// The source and target prefs are now an ordered list of
		// the preferred port selections
		// If the list contains gaps, compact it

		for (var i = 0; i < 2; i++)
		{
			if (dir[i] != 0x0)
			{
				continue;
			}

			if ((prefOrdering[i][0] & portConstraint[i]) == 0)
			{
				prefOrdering[i][0] = prefOrdering[i][1];
			}

			dirPref[i] = prefOrdering[i][0] & portConstraint[i];
			dirPref[i] |= (prefOrdering[i][1] & portConstraint[i]) << 8;
			dirPref[i] |= (prefOrdering[1 - i][i] & portConstraint[i]) << 16;
			dirPref[i] |= (prefOrdering[1 - i][1 - i] & portConstraint[i]) << 24;

			if ((dirPref[i] & 0xF) == 0)
			{
				dirPref[i] = dirPref[i] << 8;
			}
			
			if ((dirPref[i] & 0xF00) == 0)
			{
				dirPref[i] = (dirPref[i] & 0xF) | dirPref[i] >> 8;
			}
			
			if ((dirPref[i] & 0xF0000) == 0)
			{
				dirPref[i] = (dirPref[i] & 0xFFFF)
						| ((dirPref[i] & 0xF000000) >> 8);
			}

			dir[i] = dirPref[i] & 0xF;

			if (portConstraint[i] == mxConstants.DIRECTION_MASK_WEST
					|| portConstraint[i] == mxConstants.DIRECTION_MASK_NORTH
					|| portConstraint[i] == mxConstants.DIRECTION_MASK_EAST
					|| portConstraint[i] == mxConstants.DIRECTION_MASK_SOUTH)
			{
				dir[i] = portConstraint[i];
			}
		}

		//==============================================================
		// End of source and target direction determination

		var sourceIndex = dir[0] == mxConstants.DIRECTION_MASK_EAST ? 3
				: dir[0];
		var targetIndex = dir[1] == mxConstants.DIRECTION_MASK_EAST ? 3
				: dir[1];

		sourceIndex -= quad;
		targetIndex -= quad;

		if (sourceIndex < 1)
		{
			sourceIndex += 4;
		}
		
		if (targetIndex < 1)
		{
			targetIndex += 4;
		}

		var routePattern = mxEdgeStyle.routePatterns[sourceIndex - 1][targetIndex - 1];
		
		//console.log('routePattern', routePattern);

		mxEdgeStyle.wayPoints1[0][0] = geo[0][0];
		mxEdgeStyle.wayPoints1[0][1] = geo[0][1];

		switch (dir[0])
		{
			case mxConstants.DIRECTION_MASK_WEST:
				mxEdgeStyle.wayPoints1[0][0] -= sourceBuffer;
				mxEdgeStyle.wayPoints1[0][1] += constraint[0][1] * geo[0][3];
				break;
			case mxConstants.DIRECTION_MASK_SOUTH:
				mxEdgeStyle.wayPoints1[0][0] += constraint[0][0] * geo[0][2];
				mxEdgeStyle.wayPoints1[0][1] += geo[0][3] + sourceBuffer;
				break;
			case mxConstants.DIRECTION_MASK_EAST:
				mxEdgeStyle.wayPoints1[0][0] += geo[0][2] + sourceBuffer;
				mxEdgeStyle.wayPoints1[0][1] += constraint[0][1] * geo[0][3];
				break;
			case mxConstants.DIRECTION_MASK_NORTH:
				mxEdgeStyle.wayPoints1[0][0] += constraint[0][0] * geo[0][2];
				mxEdgeStyle.wayPoints1[0][1] -= sourceBuffer;
				break;
		}

		var currentIndex = 0;

		// Orientation, 0 horizontal, 1 vertical
		var lastOrientation = (dir[0] & (mxConstants.DIRECTION_MASK_EAST | mxConstants.DIRECTION_MASK_WEST)) > 0 ? 0
				: 1;
		var initialOrientation = lastOrientation;
		var currentOrientation = 0;

		for (var i = 0; i < routePattern.length; i++)
		{
			var nextDirection = routePattern[i] & 0xF;

			// Rotate the index of this direction by the quad
			// to get the real direction
			var directionIndex = nextDirection == mxConstants.DIRECTION_MASK_EAST ? 3
					: nextDirection;

			directionIndex += quad;

			if (directionIndex > 4)
			{
				directionIndex -= 4;
			}

			var direction = mxEdgeStyle.dirVectors[directionIndex - 1];

			currentOrientation = (directionIndex % 2 > 0) ? 0 : 1;
			// Only update the current index if the point moved
			// in the direction of the current segment move,
			// otherwise the same point is moved until there is 
			// a segment direction change
			if (currentOrientation != lastOrientation)
			{
				currentIndex++;
				// Copy the previous way point into the new one
				// We can't base the new position on index - 1
				// because sometime elbows turn out not to exist,
				// then we'd have to rewind.
				mxEdgeStyle.wayPoints1[currentIndex][0] = mxEdgeStyle.wayPoints1[currentIndex - 1][0];
				mxEdgeStyle.wayPoints1[currentIndex][1] = mxEdgeStyle.wayPoints1[currentIndex - 1][1];
			}

			var tar = (routePattern[i] & mxEdgeStyle.TARGET_MASK) > 0;
			var sou = (routePattern[i] & mxEdgeStyle.SOURCE_MASK) > 0;
			var side = (routePattern[i] & mxEdgeStyle.SIDE_MASK) >> 5;
			side = side << quad;

			if (side > 0xF)
			{
				side = side >> 4;
			}

			var center = (routePattern[i] & mxEdgeStyle.CENTER_MASK) > 0;

			if ((sou || tar) && side < 9)
			{
				var limit = 0;
				var souTar = sou ? 0 : 1;

				if (center && currentOrientation == 0)
				{
					limit = geo[souTar][0] + constraint[souTar][0] * geo[souTar][2];
				}
				else if (center)
				{
					limit = geo[souTar][1] + constraint[souTar][1] * geo[souTar][3];
				}
				else
				{
					limit = mxEdgeStyle.limits[souTar][side];
				}
				
				if (currentOrientation == 0)
				{
					var lastX = mxEdgeStyle.wayPoints1[currentIndex][0];
					var deltaX = (limit - lastX) * direction[0];

					if (deltaX > 0)
					{
						mxEdgeStyle.wayPoints1[currentIndex][0] += direction[0]
								* deltaX;
					}
				}
				else
				{
					var lastY = mxEdgeStyle.wayPoints1[currentIndex][1];
					var deltaY = (limit - lastY) * direction[1];

					if (deltaY > 0)
					{
						mxEdgeStyle.wayPoints1[currentIndex][1] += direction[1]
								* deltaY;
					}
				}
			}

			else if (center)
			{
				// Which center we're travelling to depend on the current direction
				mxEdgeStyle.wayPoints1[currentIndex][0] += direction[0]
						* Math.abs(mxEdgeStyle.vertexSeperations[directionIndex] / 2);
				mxEdgeStyle.wayPoints1[currentIndex][1] += direction[1]
						* Math.abs(mxEdgeStyle.vertexSeperations[directionIndex] / 2);
			}

			if (currentIndex > 0
					&& mxEdgeStyle.wayPoints1[currentIndex][currentOrientation] == mxEdgeStyle.wayPoints1[currentIndex - 1][currentOrientation])
			{
				currentIndex--;
			}
			else
			{
				lastOrientation = currentOrientation;
			}
		}

		for (var i = 0; i <= currentIndex; i++)
		{
			if (i == currentIndex)
			{
				// Last point can cause last segment to be in
				// same direction as jetty/approach. If so,
				// check the number of points is consistent
				// with the relative orientation of source and target
				// jx. Same orientation requires an even
				// number of turns (points), different requires
				// odd.
				var targetOrientation = (dir[1] & (mxConstants.DIRECTION_MASK_EAST | mxConstants.DIRECTION_MASK_WEST)) > 0 ? 0
						: 1;
				var sameOrient = targetOrientation == initialOrientation ? 0 : 1;

				// (currentIndex + 1) % 2 is 0 for even number of points,
				// 1 for odd
				if (sameOrient != (currentIndex + 1) % 2)
				{
					// The last point isn't required
					break;
				}
			}
			
			// Rounds in model units so that the result does not depend on the scale or translate
			result.push(new mxPoint((Math.round(mxEdgeStyle.wayPoints1[i][0] * 10) / 10 +
				state.view.translate.x) * state.view.scale,
				(Math.round(mxEdgeStyle.wayPoints1[i][1] * 10) / 10 +
				state.view.translate.y) * state.view.scale));
		}
		
		//console.log(result);

		// Removes duplicates
		var index = 1;
		
		while (index < result.length)
		{
			if (result[index - 1] == null || result[index] == null ||
				result[index - 1].x != result[index].x ||
				result[index - 1].y != result[index].y)
			{
				index++;
			}
			else
			{
				result.splice(index, 1);
			}
		}
	},
	
	getRoutePattern: function(dir, quad, dx, dy)
	{
		var sourceIndex = dir[0] == mxConstants.DIRECTION_MASK_EAST ? 3
				: dir[0];
		var targetIndex = dir[1] == mxConstants.DIRECTION_MASK_EAST ? 3
				: dir[1];

		sourceIndex -= quad;
		targetIndex -= quad;

		if (sourceIndex < 1)
		{
			sourceIndex += 4;
		}
		if (targetIndex < 1)
		{
			targetIndex += 4;
		}

		var result = routePatterns[sourceIndex - 1][targetIndex - 1];

		if (dx == 0 || dy == 0)
		{
			if (inlineRoutePatterns[sourceIndex - 1][targetIndex - 1] != null)
			{
				result = inlineRoutePatterns[sourceIndex - 1][targetIndex - 1];
			}
		}

		return result;
	}
};

;
// ---- mxgraph/src/view/mxStyleRegistry.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 * Copyright (c) 2006-2015, draw.io AG
 */
var mxStyleRegistry =
{
	/**
	 * Class: mxStyleRegistry
	 *
	 * Singleton class that acts as a global converter from string to object values
	 * in a style. This is currently only used to perimeters and edge styles.
	 *
	 * Variable: values
	 *
	 * Maps from strings to objects. The map has no prototype so that perimeter
	 * or edge style names from untrusted cell styles cannot resolve inherited
	 * members of Object.prototype (eg. constructor or toString, which pass the
	 * typeof == 'function' checks below and would then be called as a style).
	 */
	values: Object.create(null),

	/**
	 * Function: putValue
	 *
	 * Puts the given object into the registry under the given name.
	 */
	putValue: function(name, obj)
	{
		mxStyleRegistry.values[name] = obj;
	},

	/**
	 * Function: getValue
	 *
	 * Returns the value associated with the given name.
	 */
	getValue: function(name)
	{
		return mxStyleRegistry.values[name];
	},
	
	/**
	 * Function: getName
	 * 
	 * Returns the name for the given value.
	 */
	getName: function(value)
	{
		for (var key in mxStyleRegistry.values)
		{
			if (mxStyleRegistry.values[key] == value)
			{
				return key;
			}
		}
		
		return null;
	}

};

mxStyleRegistry.putValue(mxConstants.EDGESTYLE_ELBOW, mxEdgeStyle.ElbowConnector);
mxStyleRegistry.putValue(mxConstants.EDGESTYLE_ENTITY_RELATION, mxEdgeStyle.EntityRelation);
mxStyleRegistry.putValue(mxConstants.EDGESTYLE_LOOP, mxEdgeStyle.Loop);
mxStyleRegistry.putValue(mxConstants.EDGESTYLE_SIDETOSIDE, mxEdgeStyle.SideToSide);
mxStyleRegistry.putValue(mxConstants.EDGESTYLE_TOPTOBOTTOM, mxEdgeStyle.TopToBottom);
mxStyleRegistry.putValue(mxConstants.EDGESTYLE_ORTHOGONAL, mxEdgeStyle.OrthConnector);
mxStyleRegistry.putValue(mxConstants.EDGESTYLE_SEGMENT, mxEdgeStyle.SegmentConnector);

mxStyleRegistry.putValue(mxConstants.PERIMETER_ELLIPSE, mxPerimeter.EllipsePerimeter);
mxStyleRegistry.putValue(mxConstants.PERIMETER_RECTANGLE, mxPerimeter.RectanglePerimeter);
mxStyleRegistry.putValue(mxConstants.PERIMETER_RHOMBUS, mxPerimeter.RhombusPerimeter);
mxStyleRegistry.putValue(mxConstants.PERIMETER_TRIANGLE, mxPerimeter.TrianglePerimeter);
mxStyleRegistry.putValue(mxConstants.PERIMETER_HEXAGON, mxPerimeter.HexagonPerimeter);

;
// ---- js/grapheditor/Shapes.js
/**
 * Copyright (c) 2006-2015, JGraph Holdings Ltd
 */

/**
 * Registers shapes.
 */
(function()
{
	// Adds support for conditional label bounds in stencils. A stencil may
	// contain labelBounds nodes with an if attribute that contains the name
	// of a style key and x, y, w and h attributes in stencil coordinates,
	// eg. <labelBounds if="boundedLbl" x="0" y="10" w="78" h="47"/>. The
	// first node whose style key is 1 in the current cell style defines
	// the label bounds for the shape. Direction and flip styles are
	// handled in mxShape.getLabelBounds via mxUtils.getDirectedBounds.
	var shapeGetLabelMargins = mxShape.prototype.getLabelMargins;
	mxShape.prototype.getLabelMargins = function(rect)
	{
		if (this.stencil != null && this.stencil.desc != null &&
			this.style != null)
		{
			if (this.stencil.labelBounds == null)
			{
				var nodes = this.stencil.desc.getElementsByTagName('labelBounds');
				var temp = [];

				for (var i = 0; i < nodes.length; i++)
				{
					temp.push({condition: nodes[i].getAttribute('if'),
						x: Number(nodes[i].getAttribute('x') || 0),
						y: Number(nodes[i].getAttribute('y') || 0),
						w: Number(nodes[i].getAttribute('w') || this.stencil.w0),
						h: Number(nodes[i].getAttribute('h') || this.stencil.h0)});
				}

				this.stencil.labelBounds = temp;
			}

			for (var i = 0; i < this.stencil.labelBounds.length; i++)
			{
				var lb = this.stencil.labelBounds[i];

				if (lb.condition == null ||
					mxUtils.getValue(this.style, lb.condition, '0') == '1')
				{
					var aspect = this.stencil.computeAspect(this.style,
						rect.x, rect.y, rect.width, rect.height);
					var x0 = aspect.x - rect.x + lb.x * aspect.width;
					var y0 = aspect.y - rect.y + lb.y * aspect.height;

					return new mxRectangle(x0, y0,
						rect.width - x0 - lb.w * aspect.width,
						rect.height - y0 - lb.h * aspect.height);
				}
			}
		}

		return shapeGetLabelMargins.apply(this, arguments);
	};

	function TableLineShape(line, stroke, strokewidth)
	{
		mxShape.call(this);
		this.line = line;
		this.stroke = stroke;
		this.strokewidth = (strokewidth != null) ? strokewidth : 1;
		this.updateBoundsFromLine();
	};

	/**
	 * Extends mxShape.
	 */
	mxUtils.extend(TableLineShape, mxShape);

	/**
	 * Function: paintVertexShape
	 * 
	 * Redirects to redrawPath for subclasses to work.
	 */
	TableLineShape.prototype.updateBoundsFromLine = function()
	{
		var box = null;

		if (this.line != null)
		{
			for (var i = 0; i < this.line.length; i++)
			{
				var curr = this.line[i];

				if (curr != null)
				{
					var temp = new mxRectangle(curr.x, curr.y,
						this.strokewidth, this.strokewidth);

					if (box == null)
					{
						box = temp;
					}
					else
					{
						box.add(temp);
					}
				}
			}
		}

		this.bounds = (box != null) ? box : new mxRectangle();
	};

	/**
	 * Function: paintVertexShape
	 * 
	 * Redirects to redrawPath for subclasses to work.
	 */
	TableLineShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		this.paintTableLine(c, this.line, 0, 0);
	};

	/**
	 * Function: paintTableLine
	 * 
	 * Redirects to redrawPath for subclasses to work.
	 */
	TableLineShape.prototype.paintTableLine = function(c, line, dx, dy)
	{
		if (line != null)
		{
			var last = null;
			c.begin();

			for (var i = 0; i < line.length; i++)
			{
				var curr = line[i];

				if (curr != null)
				{
					if (last == null)
					{
						c.moveTo(curr.x + dx, curr.y + dy);
					}
					else if (last != null)
					{
						c.lineTo(curr.x + dx, curr.y + dy);
					}
				}

				last = curr;
			}

			c.end();
			c.stroke();
		}
	};

	/**
	 * Function: intersectsRectangle
	 * 
	 * Returns true if the shape intersects the given rectangle.
	 */
	TableLineShape.prototype.intersectsRectangle = function(rect)
	{
		var result = false;

		if (mxShape.prototype.intersectsRectangle.apply(this, arguments))
		{
			if (this.line != null)
			{
				var last = null;
	
				for (var i = 0; i < this.line.length && !result; i++)
				{
					var curr = this.line[i];
	
					if (curr != null && last != null)
					{
						result = mxUtils.rectangleIntersectsSegment(rect, last, curr);
					}
	
					last = curr;
				}
			}
		}

		return result;
	};

	mxCellRenderer.registerShape('tableLine', TableLineShape);

	// Table Shape
	function TableShape()
	{
		mxSwimlane.call(this);
	};
	
	mxUtils.extend(TableShape, mxSwimlane);

	TableShape.prototype.fixedHeaderDefault = false;

	// Paints the glass effect on the title (see paintCollapsedTable)
	TableShape.prototype.isGlassable = function()
	{
		return this.getTitleSize() > 0;
	};

	TableShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		var collapsed = (this.state != null) ? this.state.view.graph.
			isCellCollapsed(this.state.cell) : false;

		if (!collapsed && this.isCollapsedRender())
		{
			this.paintCollapsedTable(c);

			return;
		}

		var horizontal = this.isHorizontal();
		var start = this.getTitleSize();
		var fixedHeader = mxUtils.getValue(this.style,
			mxConstants.STYLE_FIXED_HEADER, this.fixedHeaderDefault);

		if (start == 0 && this.isRounded && !this.outline)
		{
			// Headerless rounded table: PartialRectangleShape has no arc
			// support and the swimlane path derives its arc from the title
			// size (0 here), so both paint square corners. Paint the
			// rounded background directly with the rectangle arc.
			var r = mxShape.prototype.getArcSize.call(this, w, h);
			c.begin();
			c.roundrect(x, y, w, h, r, r);
			c.fillAndStroke();
		}
		else if ((start == 0 && !fixedHeader) || this.outline)
		{
			PartialRectangleShape.prototype.paintVertexShape.apply(this, arguments);
		}
		else
		{
			mxSwimlane.prototype.paintVertexShape.apply(this, arguments);
			c.translate(-x, -y);
		}

		if (!collapsed && !this.outline &&
			((horizontal && start < h) ||
			(!horizontal && start < w)))
		{
			this.paintForeground(c, x, y, w, h);
		}
	};

	TableShape.prototype.paintForeground = function(c, x, y, w, h)
	{
		if (this.state != null)
		{
			var flipH = this.flipH;
			var flipV = this.flipV;
			
			if (this.direction == mxConstants.DIRECTION_NORTH || this.direction == mxConstants.DIRECTION_SOUTH)
			{
				var tmp = flipH;
				flipH = flipV;
				flipV = tmp;
			}
			
			// Negative transform to avoid save/restore
			c.rotate(-this.getShapeRotation(), flipH, flipV, x + w / 2, y + h / 2);
			
			var s = this.scale;
			x = this.bounds.x / s;
			y = this.bounds.y / s;
			w = this.bounds.width / s;
			h = this.bounds.height / s;

			if (this.hasStripes())
			{
				var graph = this.state.view.graph;
				var start = graph.getActualStartSize(this.state.cell, true);
				var body = graph.getCollapsedTableBands(0, 0, w, h, start).body;
				var r = (this.isRounded) ? this.getCollapsedArcSize(w, h, start) : 0;
				var pointerEvents = c.pointerEvents;
				c.pointerEvents = false;
				c.setShadow(false);
				this.paintStripes(c, x, y, w, h, r, body);
				c.pointerEvents = pointerEvents;
			}

			this.paintTableForeground(c, x, y, w, h);
		}
	};

	/**
	 * Returns true if the table has a color for the odd or even rows or
	 * columns (evenRowColor, oddRowColor, evenColumnColor, oddColumnColor).
	 */
	TableShape.prototype.hasStripes = function()
	{
		var keys = ['evenRowColor', 'oddRowColor', 'evenColumnColor', 'oddColumnColor'];

		for (var i = 0; i < keys.length; i++)
		{
			if (mxUtils.getValue(this.style, keys[i], mxConstants.NONE) != mxConstants.NONE)
			{
				return true;
			}
		}

		return false;
	};

	/**
	 * Paints the column and row striping of the table in the given body
	 * (the area below the table title in table coordinates), below the rows
	 * and cells so that their own fills cover the striping. Odd and even are
	 * counted from 1 for the visible rows and the columns of the first visible
	 * row, so evenRowColor is the color of every second row. Columns use the
	 * width of a single column for merged cells (alternateBounds).
	 */
	TableShape.prototype.paintStripes = function(c, x, y, w, h, r, body)
	{
		var graph = this.state.view.graph;
		var model = graph.model;
		var evenRowColor = mxUtils.getValue(this.style, 'evenRowColor', mxConstants.NONE);
		var oddRowColor = mxUtils.getValue(this.style, 'oddRowColor', mxConstants.NONE);
		var evenColColor = mxUtils.getValue(this.style, 'evenColumnColor', mxConstants.NONE);
		var oddColColor = mxUtils.getValue(this.style, 'oddColumnColor', mxConstants.NONE);
		var rows = model.getChildCells(this.state.cell, true);
		var visible = [];

		for (var i = 0; i < rows.length; i++)
		{
			if (model.isVisible(rows[i]) && graph.getCellGeometry(rows[i]) != null)
			{
				visible.push(rows[i]);
			}
		}

		var fill = mxUtils.bind(this, function(clr, rect)
		{
			if (clr != mxConstants.NONE && rect.width > 0 && rect.height > 0)
			{
				c.setFillColor(clr);
				this.addCollapsedRegionPath(c, x, y, w, h, r, rect);
				c.fill();
			}
		});

		if ((evenColColor != mxConstants.NONE || oddColColor != mxConstants.NONE) &&
			visible.length > 0)
		{
			var rowGeo = graph.getCellGeometry(visible[0]);
			var cols = model.getChildCells(visible[0], true);

			for (var i = 0; i < cols.length; i++)
			{
				var geo = graph.getCellGeometry(cols[i]);

				if (geo != null)
				{
					var gw = (geo.alternateBounds != null) ?
						geo.alternateBounds.width : geo.width;
					fill((mxUtils.mod(i, 2) == 1) ? evenColColor : oddColColor,
						new mxRectangle(rowGeo.x + geo.x, body.y, gw, body.height));
				}
			}
		}

		if (evenRowColor != mxConstants.NONE || oddRowColor != mxConstants.NONE)
		{
			for (var i = 0; i < visible.length; i++)
			{
				var geo = graph.getCellGeometry(visible[i]);
				fill((mxUtils.mod(i, 2) == 1) ? evenRowColor : oddRowColor,
					new mxRectangle(body.x, geo.y, body.width, geo.height));
			}
		}
	};

	TableShape.prototype.paintTableForeground = function(c, x, y, w, h)
	{
		var lines = this.state.view.graph.getTableLines(this.state.cell,
			mxUtils.getValue(this.state.style, 'rowLines', '1') != '0',
			mxUtils.getValue(this.state.style, 'columnLines', '1') != '0');

		for (var i = 0; i < lines.length; i++)
		{
			TableLineShape.prototype.paintTableLine(c, lines[i], x, y);
		}
	}
	
	/**
	 * Returns true if this table paints its rows and cells with collapsed
	 * borders (tableRender=collapsed, see Graph.isCollapsedTable).
	 */
	TableShape.prototype.isCollapsedRender = function()
	{
		return this.state != null && !this.outline && this.style != null &&
			this.style['tableRender'] == 'collapsed' &&
			this.state.view.graph.isCollapsedTable != null &&
			this.state.view.graph.isCollapsedTable(this.state.cell);
	};

	/**
	 * Disables the shadow filter on the shape node of a collapsed table, which
	 * would add shadows to all fills and borders of the rows and cells. The
	 * shadow is added to the table background in paintCollapsedTable.
	 */
	TableShape.prototype.isShadowEnabled = function()
	{
		return mxSwimlane.prototype.isShadowEnabled.apply(this, arguments) &&
			(!this.isCollapsedRender() || this.state.view.graph.isCellCollapsed(this.state.cell));
	};

	/**
	 * Returns the arc size for the outline of a collapsed table.
	 */
	TableShape.prototype.getCollapsedArcSize = function(w, h, start)
	{
		var r = 0;

		if (this.isRounded)
		{
			var size = Math.max(start.x, start.y, start.width, start.height);

			if (size == 0)
			{
				r = mxShape.prototype.getArcSize.call(this, w, h);
			}
			else
			{
				r = this.getSwimlaneArcSize(w, h, size);
				r = Math.min(((start.y > 0 || start.height > 0) ? h : w) - size,
					Math.min(size, r));
			}
		}

		return Math.max(0, Math.min(r, w / 2, h / 2));
	};

	/**
	 * Adds the path for the given rectangle to the canvas, where the corners
	 * that are corners of the table with the given size follow the arc of the
	 * table outline. The canvas has no clipping, so the fills of corner cells
	 * must be shaped like the outline.
	 */
	TableShape.prototype.addCollapsedRegionPath = function(c, x, y, w, h, r, rect)
	{
		var eps = 0.01;
		var x0 = rect.x, y0 = rect.y, x1 = rect.x + rect.width, y1 = rect.y + rect.height;
		var top = Math.abs(y0) < eps, left = Math.abs(x0) < eps;
		var bottom = Math.abs(y1 - h) < eps, right = Math.abs(x1 - w) < eps;
		var tl = r > 0 && top && left, tr = r > 0 && top && right;
		var br = r > 0 && bottom && right, bl = r > 0 && bottom && left;
		var rr = Math.min(r, rect.width / (((tl && tr) || (bl && br)) ? 2 : 1),
			rect.height / (((tl && bl) || (tr && br)) ? 2 : 1));
		x0 += x;
		x1 += x;
		y0 += y;
		y1 += y;

		c.begin();

		if (tl)
		{
			c.moveTo(x0, y0 + rr);
			c.arcTo(rr, rr, 0, 0, 1, x0 + rr, y0);
		}
		else
		{
			c.moveTo(x0, y0);
		}

		if (tr)
		{
			c.lineTo(x1 - rr, y0);
			c.arcTo(rr, rr, 0, 0, 1, x1, y0 + rr);
		}
		else
		{
			c.lineTo(x1, y0);
		}

		if (br)
		{
			c.lineTo(x1, y1 - rr);
			c.arcTo(rr, rr, 0, 0, 1, x1 - rr, y1);
		}
		else
		{
			c.lineTo(x1, y1);
		}

		if (bl)
		{
			c.lineTo(x0 + rr, y1);
			c.arcTo(rr, rr, 0, 0, 1, x0, y1 - rr);
		}
		else
		{
			c.lineTo(x0, y1);
		}

		c.close();
	};

	/**
	 * Fills the given region of a row or cell with the given fill info (see
	 * Graph.getCollapsedTableShapeInfo).
	 */
	TableShape.prototype.fillCollapsedRegion = function(c, x, y, w, h, r, rect, fill, info, gradientBounds)
	{
		if (fill != null && fill != mxConstants.NONE && rect.width > 0 && rect.height > 0)
		{
			c.save();
			c.setAlpha(info.opacity / 100);
			c.setFillAlpha(info.fillOpacity / 100);

			if (info.gradient != null && info.gradient != mxConstants.NONE &&
				gradientBounds != null)
			{
				c.setGradient(fill, info.gradient, x + gradientBounds.x,
					y + gradientBounds.y, gradientBounds.width,
					gradientBounds.height, info.gradientDirection);
			}
			else
			{
				c.setFillColor(fill);
			}

			this.addCollapsedRegionPath(c, x, y, w, h, r, rect);
			c.fill();
			c.restore();
		}
	};

	/**
	 * Fills the given row or cell (see Graph.getCollapsedTableRegions).
	 */
	TableShape.prototype.fillCollapsedChild = function(c, x, y, w, h, r, child)
	{
		if (child.takeover && child.info != null)
		{
			if (child.mode == 'full')
			{
				this.fillCollapsedRegion(c, x, y, w, h, r, child,
					child.info.fill, child.info, child);
			}
			else if (child.mode == 'lane')
			{
				var bands = child.split.bands;

				for (var i = 0; i < bands.length; i++)
				{
					this.fillCollapsedRegion(c, x, y, w, h, r, bands[i],
						child.info.fill, child.info, bands[i]);
				}

				this.fillCollapsedRegion(c, x, y, w, h, r, child.split.body,
					child.info.laneFill, child.info, null);
			}
		}
	};

	/**
	 * Sets the given border (see Graph.createCollapsedTableBorder) as the
	 * stroke of the canvas.
	 */
	TableShape.prototype.setCollapsedBorder = function(c, border)
	{
		c.setAlpha(border.opacity / 100);
		c.setStrokeAlpha(border.strokeOpacity / 100);
		c.setStrokeColor(border.color);
		c.setStrokeWidth(border.width);
		c.setDashed(border.dashed, border.fixDash);

		if (border.dashed)
		{
			c.setDashPattern((border.dashPattern != null) ?
				border.dashPattern : '3 3');
		}
	};

	/**
	 * Paints the table, its rows and cells with collapsed borders. The table
	 * is painted below its rows and cells, which only paint their labels and
	 * a transparent area for events (see Graph.isCollapsedTableChildShape).
	 * The fills are painted in the order table, column and row striping,
	 * rows and cells, so that the fill of a cell covers the fill of its row,
	 * which covers the striping and the table fill. All borders are then
	 * painted on top so that fills never hide them. Each piece of the grid
	 * is painted once with the stroke of its owner (see
	 * Graph.getCollapsedTableBorders).
	 */
	TableShape.prototype.paintCollapsedTable = function(c)
	{
		var graph = this.state.view.graph;
		var cell = this.state.cell;
		var flipH = this.flipH;
		var flipV = this.flipV;

		if (this.direction == mxConstants.DIRECTION_NORTH ||
			this.direction == mxConstants.DIRECTION_SOUTH)
		{
			var tmp = flipH;
			flipH = flipV;
			flipV = tmp;
		}

		var s = this.scale;
		var x = this.bounds.x / s;
		var y = this.bounds.y / s;
		var w = this.bounds.width / s;
		var h = this.bounds.height / s;

		// Uses unrotated coordinates as rows and cells are not rotated
		c.rotate(-this.getShapeRotation(), flipH, flipV, x + w / 2, y + h / 2);

		var pointerEvents = c.pointerEvents;
		var tableBorder = graph.createCollapsedTableBorder(this.stroke, this);
		var data = graph.getCollapsedTableRegions(cell, w, h);
		var borders = graph.getCollapsedTableBorders(cell, w, h, tableBorder, data);
		var r = this.getCollapsedArcSize(w, h, data.start);
		var full = new mxRectangle(0, 0, w, h);
		var events = mxUtils.getValue(this.style, mxConstants.STYLE_POINTER_EVENTS, '1') == '1';

		// Table background with shadow in a separate group as the shadow
		// filter of the shape node is disabled (see isShadowEnabled)
		var root = c.root;
		var group = null;

		if (this.isShadow && root != null && c instanceof mxSvgCanvas2D)
		{
			group = c.createElement('g');
			group.style.filter = this.createDropShadow(this.getShadowStyle(), c.state.scale);
			root.appendChild(group);
			c.root = group;
		}

		if (graph.getCollapsedTableFillMode(this.style, data.start) == 'full')
		{
			this.addCollapsedRegionPath(c, x, y, w, h, r, full);
			c.fill();
		}
		else
		{
			for (var i = 0; i < data.title.bands.length; i++)
			{
				this.addCollapsedRegionPath(c, x, y, w, h, r, data.title.bands[i]);
				c.fill();
			}

			if (this.laneFill != null && this.laneFill != mxConstants.NONE)
			{
				c.pointerEvents = pointerEvents && events;
				c.setFillColor(this.laneFill);
				this.addCollapsedRegionPath(c, x, y, w, h, r, data.title.body);
				c.fill();
				c.pointerEvents = pointerEvents;
			}
		}

		if (this.isShadow && graph.getCollapsedTableBorderKey(tableBorder) != null)
		{
			this.addCollapsedRegionPath(c, x, y, w, h, r, full);
			c.stroke();
		}

		if (group != null)
		{
			c.root = root;
		}

		c.setShadow(false);
		c.pointerEvents = false;

		// Striping
		this.paintStripes(c, x, y, w, h, r, data.title.body);

		// Row and cell fills
		for (var i = 0; i < data.rows.length; i++)
		{
			this.fillCollapsedChild(c, x, y, w, h, r, data.rows[i]);
		}

		for (var i = 0; i < data.cells.length; i++)
		{
			this.fillCollapsedChild(c, x, y, w, h, r, data.cells[i]);
		}

		// Inner borders grouped by style, thicker borders on top
		var groups = {};
		var keys = [];

		for (var i = 0; i < borders.lines.length; i++)
		{
			var line = borders.lines[i];

			if (groups[line.key] == null)
			{
				groups[line.key] = [];
				keys.push(line.key);
			}

			groups[line.key].push(line);
		}

		// Widths that are no numbers (eg. strokeWidth=abc) paint as thin lines
		keys.sort(function(k1, k2)
		{
			return mxUtils.compareNumbers(groups[k1][0].border.width || 0,
				groups[k2][0].border.width || 0);
		});

		c.setLineCap('square');

		for (var i = 0; i < keys.length; i++)
		{
			var lines = groups[keys[i]];
			c.save();
			this.setCollapsedBorder(c, lines[0].border);
			c.begin();

			for (var j = 0; j < lines.length; j++)
			{
				c.moveTo(x + lines[j].x1, y + lines[j].y1);
				c.lineTo(x + lines[j].x2, y + lines[j].y2);
			}

			c.stroke();
			c.restore();
		}

		c.setLineCap('flat');
		c.pointerEvents = pointerEvents;
		this.paintCollapsedOutline(c, x, y, w, h, r, borders.outline);

		if (this.glass && this.fill != null && this.fill != mxConstants.NONE)
		{
			for (var i = 0; i < data.title.bands.length; i++)
			{
				var band = data.title.bands[i];
				this.paintTitleGlassEffect(c, x + band.x, y + band.y, band.width,
					band.height, r, data.title.sides[i]);
			}
		}
	};

	/**
	 * Paints the outline of a collapsed table with the given outline pieces
	 * (see Graph.getCollapsedTableBorders). Consecutive pieces with the same
	 * border are painted as one path, including the corner arcs.
	 */
	TableShape.prototype.paintCollapsedOutline = function(c, x, y, w, h, r, outline)
	{
		var graph = this.state.view.graph;
		var eps = 0.01;
		var ops = [];
		var corners = [];

		// Sides in clockwise order with start point and direction
		var sides = [{pieces: outline.top, x0: 0, y0: 0, dx: 1, dy: 0, len: w, rev: false},
			{pieces: outline.right, x0: w, y0: 0, dx: 0, dy: 1, len: h, rev: false},
			{pieces: outline.bottom, x0: w, y0: h, dx: -1, dy: 0, len: w, rev: true},
			{pieces: outline.left, x0: 0, y0: h, dx: 0, dy: -1, len: h, rev: true}];

		function getPoint(side, t)
		{
			return new mxPoint(side.x0 + side.dx * t, side.y0 + side.dy * t);
		};

		for (var i = 0; i < sides.length; i++)
		{
			var side = sides[i];
			var pieces = side.pieces.slice();

			if (side.rev)
			{
				pieces.reverse();
			}

			side.first = (pieces.length > 0) ? pieces[0].border : null;
			side.last = (pieces.length > 0) ? pieces[pieces.length - 1].border : null;

			for (var j = 0; j < pieces.length; j++)
			{
				var t0 = Math.max(r, (side.rev) ? side.len - pieces[j].b : pieces[j].a);
				var t1 = Math.min(side.len - r, (side.rev) ? side.len - pieces[j].a : pieces[j].b);

				if (t1 - t0 > eps)
				{
					ops.push({arc: false, from: getPoint(side, t0), to: getPoint(side, t1),
						border: pieces[j].border});
				}
			}

			if (r > 0)
			{
				var corner = {arc: true, side: i, from: getPoint(side, side.len - r)};
				corners.push(corner);
				ops.push(corner);
			}
		}

		// Corner arcs use the border of the incoming or else the outgoing side
		for (var i = 0; i < corners.length; i++)
		{
			var side = sides[corners[i].side];
			var next = sides[(corners[i].side + 1) % sides.length];
			var border = side.last;

			if (graph.getCollapsedTableBorderKey(border) == null)
			{
				border = next.first;
			}

			corners[i].to = getPoint(next, r);
			corners[i].border = border;
		}

		for (var i = 0; i < ops.length; i++)
		{
			ops[i].key = graph.getCollapsedTableBorderKey(ops[i].border);
		}

		function isJoined(op1, op2)
		{
			return op1.key == op2.key && Math.abs(op1.to.x - op2.from.x) < eps &&
				Math.abs(op1.to.y - op2.from.y) < eps;
		};

		var paintRun = mxUtils.bind(this, function(run, close)
		{
			c.save();
			this.setCollapsedBorder(c, run[0].border);
			c.begin();
			c.moveTo(x + run[0].from.x, y + run[0].from.y);

			for (var k = 0; k < run.length; k++)
			{
				if (run[k].arc)
				{
					c.arcTo(r, r, 0, 0, 1, x + run[k].to.x, y + run[k].to.y);
				}
				else
				{
					c.lineTo(x + run[k].to.x, y + run[k].to.y);
				}
			}

			if (close)
			{
				c.close();
			}

			c.stroke();
			c.restore();
		});

		// Starts at the first break in the outline
		var start = -1;

		for (var i = 0; i < ops.length && start < 0; i++)
		{
			if (!isJoined(ops[(i + ops.length - 1) % ops.length], ops[i]))
			{
				start = i;
			}
		}

		if (start < 0)
		{
			if (ops.length > 0 && ops[0].key != null)
			{
				paintRun(ops, true);
			}
		}
		else
		{
			var run = null;

			for (var i = 0; i < ops.length; i++)
			{
				var op = ops[(start + i) % ops.length];

				if (run != null && !isJoined(run[run.length - 1], op))
				{
					paintRun(run, false);
					run = null;
				}

				if (op.key != null)
				{
					run = (run != null) ? run : [];
					run.push(op);
				}
			}

			if (run != null)
			{
				paintRun(run, false);
			}
		}
	};

	TableShape.prototype.configurePointerEvents = function(c)
	{
		var start = this.getTitleSize();

		if (start == 0)
		{
			c.pointerEvents = false;
		}
		else
		{
			mxSwimlane.prototype.configurePointerEvents.apply(this, arguments);
		}
	};

	mxCellRenderer.registerShape('table', TableShape);

	// Table Row Shape
	function TableRowShape()
	{
		TableShape.call(this);
	};
	
	mxUtils.extend(TableRowShape, TableShape);

	TableRowShape.prototype.isGlassable = function()
	{
		return false;
	};

	TableRowShape.prototype.paintForeground = function()
	{
		// overridden to do nothing
	};
	
	mxCellRenderer.registerShape('tableRow', TableRowShape);

	// Places the title of a table cell or row whose title region is pulled to
	// 0 (startSize=0) in the cell instead of on the border of the empty title
	// region: a cell's title in the middle of the cell and a row's title in the
	// middle of the first cell of the row (or of the row if it has no cells).
	// Tables and other swimlanes keep their title in the title region.
	var mxSwimlaneGetLabelBounds = mxSwimlane.prototype.getLabelBounds;
	mxSwimlane.prototype.getLabelBounds = function(rect)
	{
		var graph = (this.state != null) ? this.state.view.graph : null;

		if (graph != null && graph.isTableCell != null && this.getTitleSize() == 0 &&
			mxUtils.getValue(this.style, 'childLayout', null) != 'tableLayout')
		{
			var cell = this.state.cell;

			if (graph.isTableCell(cell))
			{
				return mxShape.prototype.getLabelBounds.apply(this, arguments);
			}
			else if (graph.isTableRow(cell))
			{
				var bounds = this.getTableRowTitleBounds(rect);

				return (bounds != null) ? bounds :
					mxShape.prototype.getLabelBounds.apply(this, arguments);
			}
		}

		return mxSwimlaneGetLabelBounds.apply(this, arguments);
	};

	/**
	 * Returns the label bounds for the middle of the first cell of the table
	 * row of this shape (see Graph.getTableRowFirstCellBounds) for the given
	 * label bounds of the row, or null if the row has no cells. The bounds of
	 * a vertical label are the bounds of the horizontal label rotated by 90
	 * degrees around the center of the row (see mxCellRenderer.getLabelBounds).
	 */
	mxSwimlane.prototype.getTableRowTitleBounds = function(rect)
	{
		var cell = this.state.view.graph.getTableRowFirstCellBounds(this.state.cell);
		var result = null;

		if (cell != null)
		{
			var inverted = this.state.text != null &&
				this.state.text.isPaintBoundsInverted();
			var w = (inverted) ? rect.height : rect.width;
			var h = (inverted) ? rect.width : rect.height;
			var x = Math.max(0, Math.min(w, cell.x * this.scale));
			var y = Math.max(0, Math.min(h, cell.y * this.scale));
			var cw = Math.max(0, Math.min(w - x, cell.width * this.scale));
			var ch = Math.max(0, Math.min(h - y, cell.height * this.scale));

			// Center of the cell relative to the center of the row
			var dx = x + (cw - w) / 2;
			var dy = y + (ch - h) / 2;
			var cx = rect.getCenterX();
			var cy = rect.getCenterY();

			result = (inverted) ? new mxRectangle(cx - dy - ch / 2, cy + dx - cw / 2, ch, cw) :
				new mxRectangle(cx + dx - cw / 2, cy + dy - ch / 2, cw, ch);
		}

		return result;
	};

	// Repaints the grid lines a filled swimlane-shaped table cell (table, table
	// row or lane) would otherwise hide with its fill. The table draws the lines
	// centered on the cell boundaries and below its child cells, so the fill
	// covers its half of them (see Graph.paintTableCellLines). mxSwimlane has
	// translated the canvas to the shape origin, so the cell bounds are 0, 0,
	// w, h here. TableShape/TableRowShape reach this via the super call. The
	// canvas of a shape with a direction (eg. a row title with horizontal text,
	// direction=north) is rotated, so the lines are mapped to the canvas.
	var mxSwimlanePaintVertexShape = mxSwimlane.prototype.paintVertexShape;
	mxSwimlane.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		mxSwimlanePaintVertexShape.apply(this, arguments);

		if (this.state != null && !this.outline)
		{
			var graph = this.state.view.graph;
			var filled = (this.fill != null && this.fill != mxConstants.NONE) ||
				(this.laneFill != null && this.laneFill != mxConstants.NONE);

			if (filled && graph.paintTableCellLines != null)
			{
				var cell = this.state.cell;
				var directed = this.getDirectionMap(w, h);

				// A table row only fills its title strip, so the separators are
				// only covered there. Restricting the repaint to the strip leaves
				// the body lines to the lane cells and avoids drawing across
				// rowspan gaps the table left in the body.
				if (graph.isTableRow != null && graph.isTableRow(cell))
				{
					var start = this.getTitleSize();

					if (directed != null)
					{
						var dir = graph.getSwimlaneDirection(this.style);
						var cw = directed.width;
						var ch = directed.height;
						var sw = (dir == mxConstants.DIRECTION_WEST ||
							dir == mxConstants.DIRECTION_EAST) ? Math.min(start, cw) : cw;
						var sh = (dir == mxConstants.DIRECTION_NORTH ||
							dir == mxConstants.DIRECTION_SOUTH) ? Math.min(start, ch) : ch;

						graph.paintTableCellLines(c, cell,
							(dir == mxConstants.DIRECTION_EAST) ? cw - sw : 0,
							(dir == mxConstants.DIRECTION_SOUTH) ? ch - sh : 0,
							sw, sh, this.stroke, this.strokewidth, directed.map);
					}
					else if (this.isHorizontal())
					{
						graph.paintTableCellLines(c, cell, 0, 0, w,
							Math.min(start, h), this.stroke, this.strokewidth);
					}
					else
					{
						graph.paintTableCellLines(c, cell, 0, 0,
							Math.min(start, w), h, this.stroke, this.strokewidth);
					}
				}
				else if (directed != null)
				{
					graph.paintTableCellLines(c, cell, 0, 0, directed.width,
						directed.height, this.stroke, this.strokewidth, directed.map);
				}
				else
				{
					graph.paintTableCellLines(c, cell, 0, 0, w, h,
						this.stroke, this.strokewidth);
				}
			}
		}
	};

	/**
	 * Returns the size of this swimlane in the coordinates of its cell and a
	 * function that maps a point of the cell to the canvas in paintVertexShape,
	 * or null if the shape has no direction. In paintVertexShape the canvas is
	 * translated to the origin of the paint bounds, which have the given size,
	 * and rotated for the direction (see mxShape.paint and updateTransform).
	 * The map inverts the rotation of the direction with the flips of the
	 * shape (see mxSvgCanvas2D.rotate), so the points keep the rotation of the
	 * cell.
	 */
	mxSwimlane.prototype.getDirectionMap = function(w, h)
	{
		var theta = (this.direction == mxConstants.DIRECTION_NORTH) ? 270 :
			((this.direction == mxConstants.DIRECTION_WEST) ? 180 :
			((this.direction == mxConstants.DIRECTION_SOUTH) ? 90 : 0));
		var result = null;

		if (theta != 0)
		{
			var flipH = this.flipH;
			var flipV = this.flipV;
			var cw = (theta != 180) ? h : w;
			var ch = (theta != 180) ? w : h;
			var center = new mxPoint(w / 2, h / 2);

			// The canvas is rotated by theta + 180 for two flips and reflected
			// after a rotation by -theta for one flip, which is its own inverse
			var rad = ((flipH && flipV) ? -theta - 180 : -theta) * Math.PI / 180;
			var cos = Math.cos(rad);
			var sin = Math.sin(rad);

			result = {width: cw, height: ch, map: function(px, py)
			{
				var pt = mxUtils.getRotatedPoint(new mxPoint(center.x - cw / 2 + px,
					center.y - ch / 2 + py), cos, sin, center);

				if (flipH && !flipV)
				{
					pt.x = 2 * center.x - pt.x;
				}
				else if (flipV && !flipH)
				{
					pt.y = 2 * center.y - pt.y;
				}

				return pt;
			}};
		}

		return result;
	};

	// Cube Shape, supports size style
	function CubeShape()
	{
		mxCylinder.call(this);
	};

	mxUtils.extend(CubeShape, mxCylinder);

	CubeShape.prototype.size = 20;

	CubeShape.prototype.darkOpacity = 0;

	CubeShape.prototype.darkOpacity2 = 0;
	
	CubeShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		var s = Math.max(0, Math.min(w, Math.min(h, parseFloat(mxUtils.getValue(this.style, 'size', this.size)))));
		var op = Math.max(-1, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'darkOpacity', this.darkOpacity))));
		var op2 = Math.max(-1, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'darkOpacity2', this.darkOpacity2))));
		c.translate(x, y);
		
		c.begin();
		c.moveTo(0, 0);
		c.lineTo(w - s, 0);
		c.lineTo(w, s);
		c.lineTo(w, h);
		c.lineTo(s, h);
		c.lineTo(0, h - s);
		c.lineTo(0, 0);
		c.close();
		c.end();
		c.fillAndStroke();
		
		if (!this.outline)
		{
			c.setShadow(false);
	
			if (op != 0)
			{
				c.setFillAlpha(Math.abs(op));
				c.setFillColor((op < 0) ? '#FFFFFF' : '#000000');
				c.begin();
				c.moveTo(0, 0);
				c.lineTo(w - s, 0);
				c.lineTo(w, s);
				c.lineTo(s, s);
				c.close();
				c.fill();
			}

			if (op2 != 0)
			{
				c.setFillAlpha(Math.abs(op2));
				c.setFillColor((op2 < 0) ? '#FFFFFF' : '#000000');
				c.begin();
				c.moveTo(0, 0);
				c.lineTo(s, s);
				c.lineTo(s, h);
				c.lineTo(0, h - s);
				c.close();
				c.fill();
			}
			
			c.begin();
			c.moveTo(s, h);
			c.lineTo(s, s);
			c.lineTo(0, 0);
			c.moveTo(s, s);
			c.lineTo(w, s);
			c.end();
			c.stroke();
		}
	};

	CubeShape.prototype.getLabelMargins = function(rect)
	{
		if (mxUtils.getValue(this.style, 'boundedLbl', false))
		{
			var s = parseFloat(mxUtils.getValue(this.style, 'size', this.size)) * this.scale;
			
			return new mxRectangle(s, s, 0, 0);
		}
		
		return null;
	};
	
	mxCellRenderer.registerShape('cube', CubeShape);
	
	var tan30 = Math.tan(mxUtils.toRadians(30));

	var tan30Dx = (0.5 - tan30) / 2;

	mxCellRenderer.registerShape('isoRectangle', IsoRectangleShape);
	
	// Wire Shape
	function WireShape()
	{
		mxConnector.call(this);
	};

	mxUtils.extend(WireShape, mxConnector);

	WireShape.prototype.paintEdgeShape = function(c, pts)
	{
		// The indirection via functions for markers is needed in
		// order to apply the offsets before painting the line and
		// paint the markers after painting the line.
		var sourceMarker = this.createMarker(c, pts, true);
		var targetMarker = this.createMarker(c, pts, false);

		// Paints base line without dash pattern
		c.setDashed(false);
		mxPolyline.prototype.paintEdgeShape.apply(this, arguments);
		
		// Paints dashed line with dash pattern and fill color
		if (this.isDashed != null)
		{
			c.setDashed(this.isDashed, (this.style != null) ?
				mxUtils.getValue(this.style, mxConstants.STYLE_FIX_DASH, false) == 1 : false);
		}

		c.setShadow(false);
		c.setStrokeColor(this.fill);
		mxPolyline.prototype.paintEdgeShape.apply(this, arguments);

		// Paints markers with stroke color
		c.setStrokeColor(this.stroke);
		c.setFillColor(this.stroke);
		c.setDashed(false);
		
		if (sourceMarker != null)
		{
			sourceMarker();
		}
		
		if (targetMarker != null)
		{
			targetMarker();
		}
	};

	mxCellRenderer.registerShape('wire', WireShape);
	
	// Cube Shape, supports size style
	function WaypointShape()
	{
		mxCylinder.call(this);
	};

	mxUtils.extend(WaypointShape, mxCylinder);

	WaypointShape.prototype.size = 6;
	
	WaypointShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		c.setFillColor(this.stroke);
		var s = Math.max(0, parseFloat(mxUtils.getValue(this.style, 'size', this.size)) - 2) + 2 * this.strokewidth;
		c.ellipse(x + (w - s) * 0.5, y + (h - s) * 0.5, s, s);
		c.fill();
		
		c.setFillColor(mxConstants.NONE);
		c.rect(x, y, w, h);
		c.fill();
	};

	mxCellRenderer.registerShape('waypoint', WaypointShape);

	// Tie Shape, paints a line across the lanes of the tie (see
	// mxGraphView.updateTieLayout) with the stroke of the tie and a head at
	// one end that scales with the stroke width
	function TieShape()
	{
		mxShape.call(this);
	};

	mxUtils.extend(TieShape, mxShape);

	TieShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		var layout = (this.state != null) ? this.state.tieLayout : null;
		var length = (layout != null) ? layout.length : 12;
		var sw = Math.max(0, Math.min(100, this.strokewidth));
		var cx = x + w / 2;
		var cy = y + h / 2;

		if (layout != null)
		{
			c.rotate(Math.atan2(layout.direction.y, layout.direction.x) * 180 / Math.PI,
				false, false, cx, cy);
		}

		c.setLineCap('round');
		c.begin();
		c.moveTo(cx, cy - length / 2);
		c.lineTo(cx, cy + length / 2);
		c.stroke();

		c.setFillColor(this.stroke);
		c.rect(cx - sw, cy + length / 2, 2 * sw, 1.5 * sw);
		c.fill();
	};

	mxCellRenderer.registerShape('tie', TieShape);
	
	// Cube Shape, supports size style
	function IsoRectangleShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(IsoRectangleShape, mxActor);

	IsoRectangleShape.prototype.size = 20;

	IsoRectangleShape.prototype.redrawPath = function(path, x, y, w, h)
	{
		var m = Math.min(w, h / tan30);

		path.translate((w - m) / 2, (h - m) / 2 + m / 4);
		path.moveTo(0, 0.25 * m);
		path.lineTo(0.5 * m, m * tan30Dx);
		path.lineTo(m, 0.25 * m);
		path.lineTo(0.5 * m, (0.5 - tan30Dx) * m);
		path.lineTo(0, 0.25 * m);
		path.close();
		path.end();
	};

	mxCellRenderer.registerShape('isoRectangle', IsoRectangleShape);

	// Cube Shape, supports size style
	function IsoCubeShape()
	{
		mxCylinder.call(this);
	};

	mxUtils.extend(IsoCubeShape, mxCylinder);

	IsoCubeShape.prototype.size = 20;

	IsoCubeShape.prototype.redrawPath = function(path, x, y, w, h, isForeground)
	{
		var m = Math.min(w, h / (0.5 + tan30));

		if (isForeground)
		{
			path.moveTo(0, 0.25 * m);
			path.lineTo(0.5 * m, (0.5 - tan30Dx) * m);
			path.lineTo(m, 0.25 * m);
			path.moveTo(0.5 * m, (0.5 - tan30Dx) * m);
			path.lineTo(0.5 * m, (1 - tan30Dx) * m);
			path.end();
		}
		else
		{
			path.translate((w - m) / 2, (h - m) / 2);
			path.moveTo(0, 0.25 * m);
			path.lineTo(0.5 * m, m * tan30Dx);
			path.lineTo(m, 0.25 * m);
			path.lineTo(m, 0.75 * m);
			path.lineTo(0.5 * m, (1 - tan30Dx) * m);
			path.lineTo(0, 0.75 * m);
			path.close();
			path.end();
		}
	};

	mxCellRenderer.registerShape('isoCube', IsoCubeShape);

	// DataStore Shape, supports size style
	function DataStoreShape()
	{
		mxCylinder.call(this);
	};

	mxUtils.extend(DataStoreShape, mxCylinder);

	DataStoreShape.prototype.redrawPath = function(c, x, y, w, h, isForeground)
	{
		var dy = Math.min(h / 2, Math.round(h / 8) + this.strokewidth - 1);
		
		if ((isForeground && this.fill != null) || (!isForeground && this.fill == null))
		{
			c.moveTo(0, dy);
			c.curveTo(0, 2 * dy, w, 2 * dy, w, dy);
			
			// Needs separate shapes for correct hit-detection
			if (!isForeground)
			{
				c.stroke();
				c.begin();
			}
			
			c.translate(0, dy / 2);
			c.moveTo(0, dy);
			c.curveTo(0, 2 * dy, w, 2 * dy, w, dy);
			
			// Needs separate shapes for correct hit-detection
			if (!isForeground)
			{
				c.stroke();
				c.begin();
			}
			
			c.translate(0, dy / 2);
			c.moveTo(0, dy);
			c.curveTo(0, 2 * dy, w, 2 * dy, w, dy);
			
			// Needs separate shapes for correct hit-detection
			if (!isForeground)
			{
				c.stroke();
				c.begin();
			}
			
			c.translate(0, -dy);
		}
		
		if (!isForeground)
		{
			c.moveTo(0, dy);
			c.curveTo(0, -dy / 3, w, -dy / 3, w, dy);
			c.lineTo(w, h - dy);
			c.curveTo(w, h + dy / 3, 0, h + dy / 3, 0, h - dy);
			c.close();
		}
	};

	DataStoreShape.prototype.getLabelMargins = function(rect)
	{
		return new mxRectangle(0, 2.5 * Math.min(rect.height / 2,
			Math.round(rect.height / 8) + this.strokewidth - 1), 0, 0);
	}

	mxCellRenderer.registerShape('datastore', DataStoreShape);

	// Note Shape, supports size style
	function NoteShape()
	{
		mxCylinder.call(this);
	};

	mxUtils.extend(NoteShape, mxCylinder);

	NoteShape.prototype.size = 30;

	NoteShape.prototype.darkOpacity = 0;
	
	NoteShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		var s = Math.max(0, Math.min(w, Math.min(h, parseFloat(mxUtils.getValue(this.style, 'size', this.size)))));
		var op = Math.max(-1, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'darkOpacity', this.darkOpacity))));
		c.translate(x, y);
		
		c.begin();
		c.moveTo(0, 0);
		c.lineTo(w - s, 0);
		c.lineTo(w, s);
		c.lineTo(w, h);
		c.lineTo(0, h);
		c.lineTo(0, 0);
		c.close();
		c.end();
		c.fillAndStroke();
		
		if (!this.outline)
		{
			c.setShadow(false);
	
			if (op != 0)
			{
				c.setFillAlpha(Math.abs(op));
				c.setFillColor((op < 0) ? '#FFFFFF' : '#000000');
				c.begin();
				c.moveTo(w - s, 0);
				c.lineTo(w - s, s);
				c.lineTo(w, s);
				c.close();
				c.fill();
			}
			
			c.begin();
			c.moveTo(w - s, 0);
			c.lineTo(w - s, s);
			c.lineTo(w, s);
			c.end();
			c.stroke();
		}
	};

	mxCellRenderer.registerShape('note', NoteShape);

	// Note Shape, supports size style
	function NoteShape2()
	{
		NoteShape.call(this);
	};
	mxUtils.extend(NoteShape2, NoteShape);
	
	mxCellRenderer.registerShape('note2', NoteShape2);

	NoteShape2.prototype.getLabelMargins = function(rect)
	{
		if (mxUtils.getValue(this.style, 'boundedLbl', false))
		{
			var size = mxUtils.getValue(this.style, 'size', 15);
			
			return new mxRectangle(0, Math.min(rect.height * this.scale, size * this.scale), 0, 0);
		}
		
		return null;
	};

	// Flexible cube Shape
	function IsoCubeShape2()
	{
		mxShape.call(this);
	};

	mxUtils.extend(IsoCubeShape2, mxShape);

	IsoCubeShape2.prototype.isoAngle = 15;
	
	IsoCubeShape2.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		var isoAngle = Math.max(0.01, Math.min(94, parseFloat(mxUtils.getValue(this.style, 'isoAngle', this.isoAngle)))) * Math.PI / 200 ;
		var isoH = Math.min(w * Math.tan(isoAngle), h * 0.5);

		c.translate(x,y);
		
		c.begin();
		c.moveTo(w * 0.5, 0);
		c.lineTo(w, isoH);
		c.lineTo(w, h - isoH);
		c.lineTo(w * 0.5, h);
		c.lineTo(0, h - isoH);
		c.lineTo(0, isoH);
		c.close();
		c.fillAndStroke();
		
		c.setShadow(false);
		
		c.begin();
		c.moveTo(0, isoH);
		c.lineTo(w * 0.5, 2 * isoH);
		c.lineTo(w, isoH);
		c.moveTo(w * 0.5, 2 * isoH);
		c.lineTo(w * 0.5, h);
		c.stroke();
	};
	
	mxCellRenderer.registerShape('isoCube2', IsoCubeShape2);
	
	// (LEGACY) Flexible cylinder Shape
	function CylinderShape()
	{
		mxShape.call(this);
	};
	
	mxUtils.extend(CylinderShape, mxShape);
	
	CylinderShape.prototype.size = 15;
	
	CylinderShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		var size = Math.max(0, Math.min(h * 0.5, parseFloat(mxUtils.getValue(this.style, 'size', this.size))));

		c.translate(x,y);

		if (size == 0)
		{
			c.rect(0, 0, w, h);
			c.fillAndStroke();
		}
		else
		{
			c.begin();
			c.moveTo(0, size);
			c.arcTo(w * 0.5, size, 0, 0, 1, w * 0.5, 0);
			c.arcTo(w * 0.5, size, 0, 0, 1, w, size);
			c.lineTo(w, h - size);
			c.arcTo(w * 0.5, size, 0, 0, 1, w * 0.5, h);
			c.arcTo(w * 0.5, size, 0, 0, 1, 0, h - size);
			c.close();
			c.fillAndStroke();
			
			c.setShadow(false);
			
			c.begin();
			c.moveTo(w, size);
			c.arcTo(w * 0.5, size, 0, 0, 1, w * 0.5, 2 * size);
			c.arcTo(w * 0.5, size, 0, 0, 1, 0, size);
			c.stroke();
		}
	};
	
	mxCellRenderer.registerShape('cylinder2', CylinderShape);
	
	// Flexible cylinder3 Shape with offset label
	function CylinderShape3(bounds, fill, stroke, strokewidth)
	{
		mxShape.call(this);
		this.bounds = bounds;
		this.fill = fill;
		this.stroke = stroke;
		this.strokewidth = (strokewidth != null) ? strokewidth : 1;
	};
	
	mxUtils.extend(CylinderShape3, mxCylinder);

	CylinderShape3.prototype.size = 15;
	
	CylinderShape3.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		var size = Math.max(0, Math.min(h * 0.5, parseFloat(mxUtils.getValue(this.style, 'size', this.size))));
		var lid = mxUtils.getValue(this.style, 'lid', true);

		c.translate(x,y);

		if (size == 0)
		{
			c.rect(0, 0, w, h);
			c.fillAndStroke();
		}
		else
		{
			c.begin();
			
			if (lid)
			{
				c.moveTo(0, size);
				c.arcTo(w * 0.5, size, 0, 0, 1, w * 0.5, 0);
				c.arcTo(w * 0.5, size, 0, 0, 1, w, size);
			}
			else
			{
				c.moveTo(0, 0);
				c.arcTo(w * 0.5, size, 0, 0, 0, w * 0.5, size);
				c.arcTo(w * 0.5, size, 0, 0, 0, w, 0);
			}

			c.lineTo(w, h - size);
			c.arcTo(w * 0.5, size, 0, 0, 1, w * 0.5, h);
			c.arcTo(w * 0.5, size, 0, 0, 1, 0, h - size);
			c.close();
			c.fillAndStroke();
			
			c.setShadow(false);
			
			if (lid)
			{
				c.begin();
				c.moveTo(w, size);
				c.arcTo(w * 0.5, size, 0, 0, 1, w * 0.5, 2 * size);
				c.arcTo(w * 0.5, size, 0, 0, 1, 0, size);
				c.stroke();
			}
		}
	};

	mxCellRenderer.registerShape('cylinder3', CylinderShape3);
	
	// Switch Shape, supports size style
	function SwitchShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(SwitchShape, mxActor);

	SwitchShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var curve = 0.5;
		c.moveTo(0, 0);
		c.quadTo(w / 2, h * curve,  w, 0);
		c.quadTo(w * (1 - curve), h / 2, w, h);
		c.quadTo(w / 2, h * (1 - curve), 0, h);
		c.quadTo(w * curve, h / 2, 0, 0);
		c.end();
	};

	mxCellRenderer.registerShape('switch', SwitchShape);

	// Folder Shape, supports tabWidth, tabHeight styles
	function FolderShape()
	{
		mxCylinder.call(this);
	};

	mxUtils.extend(FolderShape, mxCylinder);

	FolderShape.prototype.tabWidth = 60;

	FolderShape.prototype.tabHeight = 20;

	FolderShape.prototype.tabPosition = 'right';

	FolderShape.prototype.arcSize = 0.1;
	
	FolderShape.prototype.isRoundable = function()
	{
		return true;
	};
	
	FolderShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		c.translate(x, y);
		
		var dx = Math.max(0, Math.min(w, parseFloat(mxUtils.getValue(this.style, 'tabWidth', this.tabWidth))));
		var dy = Math.max(0, Math.min(h, parseFloat(mxUtils.getValue(this.style, 'tabHeight', this.tabHeight))));
		var tp = mxUtils.getValue(this.style, 'tabPosition', this.tabPosition);
		var rounded = mxUtils.getValue(this.style, 'rounded', false);
		var absArcSize = mxUtils.getValue(this.style, 'absoluteArcSize', false);
		var arcSize = parseFloat(mxUtils.getValue(this.style, 'arcSize', this.arcSize));
		
		if (!absArcSize)
		{
			arcSize = Math.min(w, h) * arcSize;
		}
		
		arcSize = Math.min(arcSize, w * 0.5, (h - dy) * 0.5);
		
		dx = Math.max(dx, arcSize);
		dx = Math.min(w - arcSize, dx);
			
		if (!rounded)
		{
			arcSize = 0;
		}
		
		c.begin();
		
		if (tp == 'left')
		{
			c.moveTo(Math.max(arcSize, 0), dy);
			c.lineTo(Math.max(arcSize, 0), 0);
			c.lineTo(dx, 0);
			c.lineTo(dx, dy);
		}
		// Right is default
		else
		{
			c.moveTo(w - dx, dy);
			c.lineTo(w - dx, 0);
			c.lineTo(w - Math.max(arcSize, 0), 0);
			c.lineTo(w - Math.max(arcSize, 0), dy);
		}
		
		if (rounded)
		{
			c.moveTo(0, arcSize + dy);
			c.arcTo(arcSize, arcSize, 0, 0, 1, arcSize, dy);
			c.lineTo(w - arcSize, dy);
			c.arcTo(arcSize, arcSize, 0, 0, 1, w, arcSize + dy);
			c.lineTo(w, h - arcSize);
			c.arcTo(arcSize, arcSize, 0, 0, 1, w - arcSize, h);
			c.lineTo(arcSize, h);
			c.arcTo(arcSize, arcSize, 0, 0, 1, 0, h - arcSize);
		}
		else
		{
			c.moveTo(0, dy);
			c.lineTo(w, dy);
			c.lineTo(w, h);
			c.lineTo(0, h);
		}
		
		c.close();
		c.fillAndStroke();
		
		c.setShadow(false);
	
		var sym = mxUtils.getValue(this.style, 'folderSymbol', null);
		
		if (sym == 'triangle')
		{
			c.begin();
			c.moveTo(w - 30, dy + 20);
			c.lineTo(w - 20, dy + 10);
			c.lineTo(w - 10, dy + 20);
			c.close();
			c.stroke();
		}
	};

	mxCellRenderer.registerShape('folder', FolderShape);

	//**********************************************************************************************************************************************************
	//UML State shape
	//**********************************************************************************************************************************************************
	function UMLStateShape()
	{
		mxCylinder.call(this);
	};

	mxUtils.extend(UMLStateShape, mxCylinder);

	UMLStateShape.prototype.arcSize = 0.1;

	UMLStateShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		c.translate(x, y);
		
		var rounded = mxUtils.getValue(this.style, 'rounded', false);
		var absArcSize = mxUtils.getValue(this.style, 'absoluteArcSize', false);
		var arcSize = parseFloat(mxUtils.getValue(this.style, 'arcSize', this.arcSize));
		var connPoint = mxUtils.getValue(this.style, 'umlStateConnection', null);
		
		if (!absArcSize)
		{
			arcSize = Math.min(w, h) * arcSize;
		}
		
		arcSize = Math.min(arcSize, w * 0.5, h * 0.5);
		
		if (!rounded)
		{
			arcSize = 0;
		}
		
		var dx = 0;
		
		if (connPoint != null)
		{
			dx = 10;
		}
		
		c.begin();
		c.moveTo(dx, arcSize);
		c.arcTo(arcSize, arcSize, 0, 0, 1, dx + arcSize, 0);
		c.lineTo(w - arcSize, 0);
		c.arcTo(arcSize, arcSize, 0, 0, 1, w, arcSize);
		c.lineTo(w, h - arcSize);
		c.arcTo(arcSize, arcSize, 0, 0, 1, w - arcSize, h);
		c.lineTo(dx + arcSize, h);
		c.arcTo(arcSize, arcSize, 0, 0, 1, dx, h - arcSize);
		c.close();
		c.fillAndStroke();
		
		c.setShadow(false);

		var sym = mxUtils.getValue(this.style, 'umlStateSymbol', null);
		
		if (sym == 'collapseState')
		{
			c.roundrect(w - 40, h - 20, 10, 10, 3, 3);
			c.stroke();
			c.roundrect(w - 20, h - 20, 10, 10, 3, 3);
			c.stroke();
			c.begin();
			c.moveTo(w - 30, h - 15);
			c.lineTo(w - 20, h - 15);
			c.stroke();
		}

		if (connPoint == 'connPointRefEntry')
		{
			c.ellipse(0, h * 0.5 - 10, 20, 20);
			c.fillAndStroke();
		}
		else if (connPoint == 'connPointRefExit')
		{
			c.ellipse(0, h * 0.5 - 10, 20, 20);
			c.fillAndStroke();
			
			c.begin();
			c.moveTo(5, h * 0.5 - 5);
			c.lineTo(15, h * 0.5 + 5);
			c.moveTo(15, h * 0.5 - 5);
			c.lineTo(5, h * 0.5 + 5);
			c.stroke();
		}
	};

	UMLStateShape.prototype.getLabelMargins = function(rect)
	{
		if (mxUtils.getValue(this.style, 'boundedLbl', false))
		{
			var connPoint = mxUtils.getValue(this.style, 'umlStateConnection', null);
			
			if (connPoint != null)
			{
				return new mxRectangle(10 * this.scale, 0, 0, 0);
			}
		}
		
		return null;
	};

	mxCellRenderer.registerShape('umlState', UMLStateShape);

	// Smiley face shape used by the mermaid journey renderer.
	// Supports smileyType=happy (default), neutral, sad.
	function SmileyFaceShape()
	{
		mxShape.call(this);
	};

	mxUtils.extend(SmileyFaceShape, mxShape);

	SmileyFaceShape.prototype.featureColor = '#666666';

	SmileyFaceShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		var smileyType = mxUtils.getValue(this.style, 'smileyType', 'happy');
		var featureColor = mxUtils.getValue(this.style, 'smileyFeatureColor',
			SmileyFaceShape.prototype.featureColor);

		c.translate(x, y);

		// Face circle uses cell's own fill/stroke + strokeWidth
		var r = Math.min(w, h) / 2;
		c.ellipse(w / 2 - r, h / 2 - r, r * 2, r * 2);
		c.fillAndStroke();

		var s = Math.min(w, h) / 30;
		var cx = w / 2;
		var cy = h / 2;

		// Eyes: r=1.5 circles at (cx±5, cy-5) with fill & stroke = featureColor,
		// stroke-width=2 to match mermaid's stroke-width="2" on the eye circles
		c.setFillColor(featureColor);
		c.setStrokeColor(featureColor);
		c.setStrokeWidth(2 * s);

		var eyeR = 1.5 * s;
		var eyeXOffset = 5 * s;
		var eyeYOffset = 5 * s;

		c.ellipse(cx - eyeXOffset - eyeR, cy - eyeYOffset - eyeR, eyeR * 2, eyeR * 2);
		c.fillAndStroke();
		c.ellipse(cx + eyeXOffset - eyeR, cy - eyeYOffset - eyeR, eyeR * 2, eyeR * 2);
		c.fillAndStroke();

		// Mouth: happy/sad are filled crescents (default mermaid fill = black,
		// stroke = #666 from .mouth CSS), neutral is a grey line
		c.setStrokeWidth(1 * s);
		c.setFillColor('#000000');

		if (smileyType == 'happy')
		{
			var mcx = cx;
			var mcy = cy + 2 * s;

			c.begin();
			c.moveTo(mcx + 7.5 * s, mcy);
			c.arcTo(7.5 * s, 7.5 * s, 0, 1, 1, mcx - 7.5 * s, mcy);
			c.lineTo(mcx - 6.818 * s, mcy);
			c.arcTo(6.818 * s, 6.818 * s, 0, 1, 0, mcx + 6.818 * s, mcy);
			c.close();
			c.fillAndStroke();
		}
		else if (smileyType == 'sad')
		{
			var mcx = cx;
			var mcy = cy + 7 * s;

			c.begin();
			c.moveTo(mcx - 7.5 * s, mcy);
			c.arcTo(7.5 * s, 7.5 * s, 0, 1, 1, mcx + 7.5 * s, mcy);
			c.lineTo(mcx + 6.818 * s, mcy);
			c.arcTo(6.818 * s, 6.818 * s, 0, 1, 0, mcx - 6.818 * s, mcy);
			c.close();
			c.fillAndStroke();
		}
		else
		{
			c.begin();
			c.moveTo(cx - 5 * s, cy + 7 * s);
			c.lineTo(cx + 5 * s, cy + 7 * s);
			c.stroke();
		}
	};

	mxCellRenderer.registerShape('smileyFace', SmileyFaceShape);

	// Card shape
	function CardShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(CardShape, mxActor);

	CardShape.prototype.size = 30;

	CardShape.prototype.isRoundable = function()
	{
		return true;
	};

	CardShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var s = Math.max(0, Math.min(w, Math.min(h, parseFloat(mxUtils.getValue(this.style, 'size', this.size)))));
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
		this.addPoints(c, [new mxPoint(s, 0), new mxPoint(w, 0), new mxPoint(w, h), new mxPoint(0, h), new mxPoint(0, s)],
				this.isRounded, arcSize, true);
		c.end();
	};

	mxCellRenderer.registerShape('card', CardShape);

	/**
	 * Returns the polar form of the given quadratic curve, which is the point
	 * at t for u = v = t and the control point of the part of the curve
	 * between u and v otherwise.
	 */
	function getQuadPolar(q, u, v)
	{
		var a = (1 - u) * (1 - v);
		var b = u * (1 - v) + v * (1 - u);

		return new mxPoint(a * q.p0.x + b * q.c.x + u * v * q.p1.x,
			a * q.p0.y + b * q.c.y + u * v * q.p1.y);
	};

	/**
	 * Adds a closed path that starts at x0, y0 to the given canvas. Each
	 * segment is [x, y] for a line or [cx, cy, x, y] for a quadratic curve to
	 * x, y, and a line back to x0, y0 closes the path. If rounded is true and
	 * arcSize is greater than 0 then the corners between segments whose
	 * tangents are not parallel are rounded with curves that keep the
	 * tangents of the segments. The arc size is reduced to half of a line
	 * and to half of the parameter range of a curve.
	 */
	function addCurvedPath(c, x0, y0, segs, rounded, arcSize)
	{
		if (!rounded || !(arcSize > 0))
		{
			c.moveTo(x0, y0);

			for (var i = 0; i < segs.length; i++)
			{
				var s = segs[i];

				if (s.length == 2)
				{
					c.lineTo(s[0], s[1]);
				}
				else
				{
					c.quadTo(s[0], s[1], s[2], s[3]);
				}
			}

			c.close();
		}
		else
		{
			var last = segs[segs.length - 1];

			if (last[last.length - 2] != x0 || last[last.length - 1] != y0)
			{
				segs = segs.concat([[x0, y0]]);
			}

			// Quadratic curves where lines have the control point in the middle
			var curves = [];
			var p = new mxPoint(x0, y0);

			for (var i = 0; i < segs.length; i++)
			{
				var s = segs[i];
				var pe = new mxPoint(s[s.length - 2], s[s.length - 1]);
				var line = s.length == 2;

				curves.push({p0: p, p1: pe, line: line, corner: false, t0: 0, t1: 0, c: (line) ?
					new mxPoint((p.x + pe.x) / 2, (p.y + pe.y) / 2) :
					new mxPoint(s[0], s[1])});
				p = pe;
			}

			// Finds the corners and the parameters where they are cut off
			for (var i = 0; i < curves.length; i++)
			{
				var q0 = curves[i];
				var q1 = curves[(i + 1) % curves.length];
				var dx0 = q0.p1.x - q0.c.x;
				var dy0 = q0.p1.y - q0.c.y;
				var dx1 = q1.c.x - q1.p0.x;
				var dy1 = q1.c.y - q1.p0.y;
				var d0 = Math.sqrt(dx0 * dx0 + dy0 * dy0);
				var d1 = Math.sqrt(dx1 * dx1 + dy1 * dy1);

				if (Math.abs(dx0 * dy1 - dy0 * dx1) > 1e-6 * d0 * d1)
				{
					q0.corner = true;
					q0.t1 = Math.min(0.5, arcSize / Math.max(1, 2 * d0));
					q1.t0 = Math.min(0.5, arcSize / Math.max(1, 2 * d1));
				}
			}

			p = getQuadPolar(curves[0], curves[0].t0, curves[0].t0);
			c.moveTo(p.x, p.y);

			for (var i = 0; i < curves.length; i++)
			{
				var q0 = curves[i];
				var t = 1 - q0.t1;
				var pe = getQuadPolar(q0, t, t);

				if (q0.line)
				{
					c.lineTo(pe.x, pe.y);
				}
				else
				{
					var pc = getQuadPolar(q0, q0.t0, t);
					c.quadTo(pc.x, pc.y, pe.x, pe.y);
				}

				// Replaces the parts that were cut off with a cubic curve
				// along the tangents of the remaining parts, which is the
				// quadratic curve to the corner point for two lines
				if (q0.corner)
				{
					var q1 = curves[(i + 1) % curves.length];
					var pn = getQuadPolar(q1, q1.t0, q1.t0);
					var c0 = getQuadPolar(q0, t, 1);
					var c1 = getQuadPolar(q1, 0, q1.t0);

					c.curveTo(pe.x + (c0.x - pe.x) * 4 / 3, pe.y + (c0.y - pe.y) * 4 / 3,
						pn.x + (c1.x - pn.x) * 4 / 3, pn.y + (c1.y - pn.y) * 4 / 3, pn.x, pn.y);
				}
			}

			c.close();
		}
	};

	// Tape shape
	function TapeShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(TapeShape, mxActor);

	TapeShape.prototype.size = 0.4;

	TapeShape.prototype.isRoundable = function()
	{
		return true;
	};

	TapeShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var dy = h * Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'size', this.size))));
		var fy = 1.4;
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;

		addCurvedPath(c, 0, dy / 2, [[w / 4, dy * fy, w / 2, dy / 2],
			[w * 3 / 4, dy * (1 - fy), w, dy / 2], [w, h - dy / 2],
			[w * 3 / 4, h - dy * fy, w / 2, h - dy / 2],
			[w / 4, h - dy * (1 - fy), 0, h - dy / 2], [0, dy / 2]],
			this.isRounded, arcSize);
		c.end();
	};
	
	TapeShape.prototype.getLabelBounds = function(rect)
	{
		if (mxUtils.getValue(this.style, 'boundedLbl', false))
		{
			var size = mxUtils.getValue(this.style, 'size', this.size);			
			var w = rect.width;
			var h = rect.height;
			
			if (this.direction == null ||
					this.direction == mxConstants.DIRECTION_EAST ||
					this.direction == mxConstants.DIRECTION_WEST)
			{
				var dy = h * size;
				
				return new mxRectangle(rect.x, rect.y + dy, w, h - 2 * dy);
			}
			else
			{
				var dx = w * size;
				
				return new mxRectangle(rect.x + dx, rect.y, w - 2 * dx, h);
			}
		}
		
		return rect;
	};
	
	mxCellRenderer.registerShape('tape', TapeShape);

	// Document shape
	function DocumentShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(DocumentShape, mxActor);

	DocumentShape.prototype.size = 0.3;

	DocumentShape.prototype.isRoundable = function()
	{
		return true;
	};

	DocumentShape.prototype.getLabelMargins = function(rect)
	{
		if (mxUtils.getValue(this.style, 'boundedLbl', false))
		{
			return new mxRectangle(0, 0, 0, parseFloat(mxUtils.getValue(
				this.style, 'size', this.size)) * rect.height);
		}
		
		return null;
	};

	DocumentShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var dy = h * Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'size', this.size))));
		var fy = 1.4;
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;

		// Left side ends at the corner if rounded and at dy / 2 as before otherwise
		addCurvedPath(c, 0, 0, [[w, 0], [w, h - dy / 2],
			[w * 3 / 4, h - dy * fy, w / 2, h - dy / 2],
			[w / 4, h - dy * (1 - fy), 0, h - dy / 2],
			[0, (this.isRounded) ? 0 : dy / 2]],
			this.isRounded, arcSize);
		c.end();
	};

	mxCellRenderer.registerShape('document', DocumentShape);

	var cylinderGetCylinderSize = mxCylinder.prototype.getCylinderSize;
	
	mxCylinder.prototype.getCylinderSize = function(x, y, w, h)
	{
		var size = mxUtils.getValue(this.style, 'size');
		
		if (size != null)
		{
			return h * Math.max(0, Math.min(1, size));
		}
		else
		{
			return cylinderGetCylinderSize.apply(this, arguments);
		}
	};
	
	mxCylinder.prototype.getLabelMargins = function(rect)
	{
		if (mxUtils.getValue(this.style, 'boundedLbl', false))
		{
			var size = mxUtils.getValue(this.style, 'size', 0.15) * 2;
			
			return new mxRectangle(0, Math.min(this.maxHeight * this.scale, rect.height * size), 0, 0);
		}
		
		return null;
	};

	CylinderShape3.prototype.getLabelMargins = function(rect)
	{
		if (mxUtils.getValue(this.style, 'boundedLbl', false))
		{
			var size = mxUtils.getValue(this.style, 'size', 15);
			
			if (!mxUtils.getValue(this.style, 'lid', true))
			{
				size /= 2;
			}
			
			return new mxRectangle(0, Math.min(rect.height * this.scale, size * 2 * this.scale), 0, Math.max(0, size * 0.3 * this.scale));
		}
		
		return null;
	};

	FolderShape.prototype.getLabelMargins = function(rect)
	{
		if (mxUtils.getValue(this.style, 'boundedLbl', false))
		{
			var sizeY = mxUtils.getValue(this.style, 'tabHeight', 15) * this.scale;

			if (mxUtils.getValue(this.style, 'labelInHeader', false))
			{
				var sizeX = mxUtils.getValue(this.style, 'tabWidth', 15) * this.scale;
				var sizeY = mxUtils.getValue(this.style, 'tabHeight', 15) * this.scale;
				var rounded = mxUtils.getValue(this.style, 'rounded', false);
				var absArcSize = mxUtils.getValue(this.style, 'absoluteArcSize', false);
				var arcSize = parseFloat(mxUtils.getValue(this.style, 'arcSize', this.arcSize));
				
				if (!absArcSize)
				{
					arcSize = Math.min(rect.width, rect.height) * arcSize;
				}
				
				arcSize = Math.min(arcSize, rect.width * 0.5, (rect.height - sizeY) * 0.5);
					
				if (!rounded)
				{
					arcSize = 0;
				}
	
				if (mxUtils.getValue(this.style, 'tabPosition', this.tabPosition) == 'left')
				{
					return new mxRectangle(arcSize, 0, Math.min(rect.width, rect.width - sizeX), Math.min(rect.height, rect.height - sizeY));
				}
				else
				{
					return new mxRectangle(Math.min(rect.width, rect.width - sizeX), 0, arcSize, Math.min(rect.height, rect.height - sizeY));
				}
			}
			else
			{
				return new mxRectangle(0, Math.min(rect.height, sizeY), 0, 0);
			}
		}
		
		return null;
	};

	UMLStateShape.prototype.getLabelMargins = function(rect)
	{
		if (mxUtils.getValue(this.style, 'boundedLbl', false))
		{
			var connPoint = mxUtils.getValue(this.style, 'umlStateConnection', null);
			
			if (connPoint != null)
			{
				return new mxRectangle(10 * this.scale, 0, 0, 0);
			}
		}
		
		return null;
	};

	NoteShape2.prototype.getLabelMargins = function(rect)
	{
		if (mxUtils.getValue(this.style, 'boundedLbl', false))
		{
			var size = mxUtils.getValue(this.style, 'size', 15);
			
			return new mxRectangle(0, Math.min(rect.height * this.scale, size * this.scale), 0, Math.max(0, size * this.scale));
		}
		
		return null;
	};

	// Parallelogram shape
	function ParallelogramShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(ParallelogramShape, mxActor);

	ParallelogramShape.prototype.size = 0.2;

	ParallelogramShape.prototype.fixedSize = 20;

	ParallelogramShape.prototype.isRoundable = function()
	{
		return true;
	};

	ParallelogramShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var fixed = mxUtils.getValue(this.style, 'fixedSize', '0') != '0';

		var dx = (fixed) ? Math.max(0, Math.min(w, parseFloat(mxUtils.getValue(this.style, 'size', this.fixedSize)))) : w * Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'size', this.size))));
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
		this.addPoints(c, [new mxPoint(0, h), new mxPoint(dx, 0), new mxPoint(w, 0), new mxPoint(w - dx, h)],
				this.isRounded, arcSize, true);
		c.end();
	};

	mxCellRenderer.registerShape('parallelogram', ParallelogramShape);

	// Trapezoid shape
	function TrapezoidShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(TrapezoidShape, mxActor);

	TrapezoidShape.prototype.size = 0.2;

	TrapezoidShape.prototype.fixedSize = 20;

	TrapezoidShape.prototype.isRoundable = function()
	{
		return true;
	};

	TrapezoidShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		
		var fixed = mxUtils.getValue(this.style, 'fixedSize', '0') != '0';

		var dx = (fixed) ? Math.max(0, Math.min(w * 0.5, parseFloat(mxUtils.getValue(this.style, 'size', this.fixedSize)))) : w * Math.max(0, Math.min(0.5, parseFloat(mxUtils.getValue(this.style, 'size', this.size))));
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
		this.addPoints(c, [new mxPoint(0, h), new mxPoint(dx, 0), new mxPoint(w - dx, 0), new mxPoint(w, h)],
				this.isRounded, arcSize, true);
	};

	mxCellRenderer.registerShape('trapezoid', TrapezoidShape);

	// Curly Bracket shape
	function CurlyBracketShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(CurlyBracketShape, mxActor);

	CurlyBracketShape.prototype.size = 0.5;

	CurlyBracketShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		c.setFillColor(null);
		var s = w * Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'size', this.size))));
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
		this.addPoints(c, [new mxPoint(w, 0), new mxPoint(s, 0), new mxPoint(s, h / 2),
		                   new mxPoint(0, h / 2), new mxPoint(s, h / 2), new mxPoint(s, h),
		                   new mxPoint(w, h)], this.isRounded, arcSize, false);
		c.end();
	};

	mxCellRenderer.registerShape('curlyBracket', CurlyBracketShape);

	// Parallel marker shape
	function ParallelMarkerShape()
	{
		mxActor.call(this);
	};
	mxUtils.extend(ParallelMarkerShape, mxActor);
	ParallelMarkerShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		c.setStrokeWidth(1);
		c.setFillColor(this.stroke);
		var w2 = w / 5;
		c.rect(0, 0, w2, h);
		c.fillAndStroke();
		c.rect(2 * w2, 0, w2, h);
		c.fillAndStroke();
		c.rect(4 * w2, 0, w2, h);
		c.fillAndStroke();
	};

	mxCellRenderer.registerShape('parallelMarker', ParallelMarkerShape);

	/**
	 * Adds handJiggle style (jiggle=n sets jiggle)
	 */
	function HandJiggle(canvas, defaultVariation)
	{
		this.canvas = canvas;
		
		// Avoids "spikes" in the output
		this.canvas.setLineJoin('round');
		this.canvas.setLineCap('round');
		
		this.defaultVariation = defaultVariation;
		
		this.originalLineTo = this.canvas.lineTo;
		this.canvas.lineTo = mxUtils.bind(this, HandJiggle.prototype.lineTo);
		
		this.originalMoveTo = this.canvas.moveTo;
		this.canvas.moveTo = mxUtils.bind(this, HandJiggle.prototype.moveTo);
		
		this.originalClose = this.canvas.close;
		this.canvas.close = mxUtils.bind(this, HandJiggle.prototype.close);
		
		this.originalQuadTo = this.canvas.quadTo;
		this.canvas.quadTo = mxUtils.bind(this, HandJiggle.prototype.quadTo);
		
		this.originalCurveTo = this.canvas.curveTo;
		this.canvas.curveTo = mxUtils.bind(this, HandJiggle.prototype.curveTo);
		
		this.originalArcTo = this.canvas.arcTo;
		this.canvas.arcTo = mxUtils.bind(this, HandJiggle.prototype.arcTo);
	};
	
	// Maximum number of segments per line
	HandJiggle.prototype.maxSegments = 10000;

	HandJiggle.prototype.moveTo = function(endX, endY)
	{
		this.originalMoveTo.apply(this.canvas, arguments);
		this.lastX = endX;
		this.lastY = endY;
		this.firstX = endX;
		this.firstY = endY;
	};
	
	HandJiggle.prototype.close = function()
	{
		if (this.firstX != null && this.firstY != null)
		{
			this.lineTo(this.firstX, this.firstY);
			this.originalClose.apply(this.canvas, arguments);
		}
		
		this.originalClose.apply(this.canvas, arguments);
	};
	
	HandJiggle.prototype.quadTo = function(x1, y1, x2, y2)
	{
		this.originalQuadTo.apply(this.canvas, arguments);
		this.lastX = x2;
		this.lastY = y2;
	};
	
	HandJiggle.prototype.curveTo = function(x1, y1, x2, y2, x3, y3)
	{
		this.originalCurveTo.apply(this.canvas, arguments);
		this.lastX = x3;
		this.lastY = y3;
	};
	
	HandJiggle.prototype.arcTo = function(rx, ry, angle, largeArcFlag, sweepFlag, x, y)
	{
		this.originalArcTo.apply(this.canvas, arguments);
		this.lastX = x;
		this.lastY = y;
	};

	HandJiggle.prototype.lineTo = function(endX, endY)
	{
		// LATER: Check why this.canvas.lastX cannot be used
		if (this.lastX != null && this.lastY != null)
		{
			var dx = Math.abs(endX - this.lastX);
			var dy = Math.abs(endY - this.lastY);
			var dist = Math.sqrt(dx * dx + dy * dy);
			
			if (dist < 2)
			{
				this.originalLineTo.apply(this.canvas, arguments);
				this.lastX = endX;
				this.lastY = endY;
				
				return;
			}
	
			// Limits the number of segments for huge sizes
			var segs = Math.min(Math.round(dist / 10), this.maxSegments);
			var variation = this.defaultVariation;
			
			if (segs < 5)
			{
				segs = 5;
				variation /= 3;
			}
			
			function sign(x)
			{
			    return typeof x === 'number' ? x ? x < 0 ? -1 : 1 : x === x ? 0 : NaN : NaN;
			}
	
			var stepX = sign(endX - this.lastX) * dx / segs;
			var stepY = sign(endY - this.lastY) * dy / segs;
	
			var fx = dx / dist;
			var fy = dy / dist;
	
			for (var s = 0; s < segs; s++)
			{
				var x = stepX * s + this.lastX;
				var y = stepY * s + this.lastY;
	
				var offset = (Math.random() - 0.5) * variation;
				this.originalLineTo.call(this.canvas, x - offset * fy, y - offset * fx);
			}
			
			this.originalLineTo.call(this.canvas, endX, endY);
			this.lastX = endX;
			this.lastY = endY;
		}
		else
		{
			this.originalLineTo.apply(this.canvas, arguments);
			this.lastX = endX;
			this.lastY = endY;
		}
	};
	
	HandJiggle.prototype.destroy = function()
	{
		 this.canvas.lineTo = this.originalLineTo;
		 this.canvas.moveTo = this.originalMoveTo;
		 this.canvas.close = this.originalClose;
		 this.canvas.quadTo = this.originalQuadTo;
		 this.canvas.curveTo = this.originalCurveTo;
		 this.canvas.arcTo = this.originalArcTo;
	};
	
	// Installs hand jiggle for comic and sketch style
	var shapeBeforePaint = mxShape.prototype.beforePaint;
	mxShape.prototype.beforePaint = function(c)
	{
		shapeBeforePaint.apply(this, arguments);
		
		if (c.handJiggle == null)
		{
			c.handJiggle = this.createHandJiggle(c);
		}
	};
	
	var shapeAfterPaint = mxShape.prototype.afterPaint;
	mxShape.prototype.afterPaint = function(c)
	{
		shapeAfterPaint.apply(this, arguments);

		if (c.handJiggle != null)
		{
			c.handJiggle.destroy();
			delete c.handJiggle;
		}
	};

	// Adds the painted bounds to the bounding box for hand-drawn styles as
	// the jiggle overshoots the shape bounds, which would otherwise clip
	// the shape in image exports and fit [jgraph/drawio#5450]
	var shapeUpdateBoundingBox = mxShape.prototype.updateBoundingBox;
	mxShape.prototype.updateBoundingBox = function()
	{
		shapeUpdateBoundingBox.apply(this, arguments);

		if (!this.useSvgBoundingBox && this.boundingBox != null && !this.outline &&
			this.style != null && (mxUtils.getValue(this.style, 'sketch', '0') != '0' ||
			mxUtils.getValue(this.style, 'comic', '0') != '0'))
		{
			var bbox = this.getSvgBoundingBox();

			if (bbox != null)
			{
				// Shadows are CSS filters and not part of the measured
				// bounds (see mxShape.augmentBoundingBox)
				this.augmentShadowBoundingBox(bbox);
				this.boundingBox.add(bbox);
			}
		}
	};

	// Returns a new HandJiggle canvas
	mxShape.prototype.createComicCanvas = function(c)
	{
		return new HandJiggle(c, mxUtils.getValue(this.style, 'jiggle', Editor.sketchDefaultJiggle));
	};
	
	// Overrides to avoid call to rect
	mxShape.prototype.createHandJiggle = function(c)
	{
		if (!this.outline && this.style != null && mxUtils.getValue(this.style, 'comic', '0') != '0')
		{
			return this.createComicCanvas(c);
		}
		
		return null;
	};
	
	// Overrides to avoid call to rect
	var mxRectangleShapeIsHtmlAllowed0 = mxRectangleShape.prototype.isHtmlAllowed;
	mxRectangleShape.prototype.isHtmlAllowed = function()
	{
		return !this.outline && (this.style == null || (mxUtils.getValue(this.style, 'comic', '0') == '0' &&
			mxUtils.getValue(this.style, 'sketch', (urlParams['rough'] == '1') ? '1' : '0') == '0')) &&
			mxRectangleShapeIsHtmlAllowed0.apply(this, arguments);
	};
	
	var mxRectangleShapePaintBackground0 = mxRectangleShape.prototype.paintBackground;
	mxRectangleShape.prototype.paintBackground = function(c, x, y, w, h)
	{
		if (c.handJiggle == null || c.handJiggle.constructor != HandJiggle)
		{
			mxRectangleShapePaintBackground0.apply(this, arguments);
		}
		else
		{
			var events = true;

			if (this.style != null)
			{
				events = mxUtils.getValue(this.style, mxConstants.STYLE_POINTER_EVENTS, '1') == '1';		
			}

			if (events || (this.fill != null && this.fill != mxConstants.NONE) ||
				(this.stroke != null && this.stroke != mxConstants.NONE))
			{
				if (!events && (this.fill == null || this.fill == mxConstants.NONE))
				{
					c.pointerEvents = false;
				}

				c.begin();

				if (this.isRounded)
				{
					var r = 0;

					if (mxUtils.getValue(this.style, mxConstants.STYLE_ABSOLUTE_ARCSIZE, 0) == '1')
					{
						r = Math.min(w / 2, Math.min(h / 2, mxUtils.getValue(this.style,
							mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2));
					}
					else
					{
						var f = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE,
							mxConstants.RECTANGLE_ROUNDING_FACTOR * 100) / 100;
						r = Math.min(w * f, h * f);
					}

					c.moveTo(x + r, y);
					c.lineTo(x + w - r, y);
					c.quadTo(x + w, y, x + w, y + r);
					c.lineTo(x + w, y + h - r);
					c.quadTo(x + w, y + h, x + w - r, y + h);
					c.lineTo(x + r, y + h);
					c.quadTo(x, y + h, x, y + h - r);
					c.lineTo(x, y + r);
					c.quadTo(x, y, x + r, y);
				}
				else
				{
					c.moveTo(x, y);
					c.lineTo(x + w, y);
					c.lineTo(x + w, y + h);
					c.lineTo(x, y + h);
					c.lineTo(x, y);
				}

				// LATER: Check if close is needed here
				c.close();
				c.end();

				c.fillAndStroke();
			}			
		}
	};
	// End of hand jiggle integration
	
	// Process Shape
	function ProcessShape()
	{
		mxRectangleShape.call(this);
	};

	mxUtils.extend(ProcessShape, mxRectangleShape);

	ProcessShape.prototype.size = 0.1;

	ProcessShape.prototype.fixedSize = false;
	
	ProcessShape.prototype.isHtmlAllowed = function()
	{
		return false;
	};
	ProcessShape.prototype.getLabelBounds = function(rect)
	{
		if (mxUtils.getValue(this.state.style, mxConstants.STYLE_HORIZONTAL, true) ==
			(this.direction == null ||
			this.direction == mxConstants.DIRECTION_EAST ||
			this.direction == mxConstants.DIRECTION_WEST))
		{
			var w = rect.width;
			var h = rect.height;
			var r = new mxRectangle(rect.x, rect.y, w, h);

			var isFixedSize = mxUtils.getValue(this.style, 'fixedSize', this.fixedSize);
			var inset = parseFloat(mxUtils.getValue(this.style, 'size', this.size));
			
			if (isFixedSize)
			{
				inset = Math.max(0, Math.min(w, inset * this.scale));
			}
			else
			{
				inset = w * Math.max(0, Math.min(1, inset));

				if (this.isRounded)
				{
					var f = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE,
						mxConstants.RECTANGLE_ROUNDING_FACTOR * 100) / 100;
					inset = Math.max(inset, Math.min(w * f, h * f));
				}
			}
			
			r.x += Math.round(inset);
			r.width -= Math.round(2 * inset);
			
			return r;
		}
		
		return rect;
	};

	ProcessShape.prototype.paintForeground = function(c, x, y, w, h)
	{
		var isFixedSize = mxUtils.getValue(this.style, 'fixedSize', this.fixedSize);
		var inset = parseFloat(mxUtils.getValue(this.style, 'size', this.size));
		
		if (isFixedSize)
		{
			inset = Math.max(0, Math.min(w, inset));
		}
		else
		{
			inset = w * Math.max(0, Math.min(1, inset));
		}
	
		if (this.isRounded)
		{
			var f = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE,
				mxConstants.RECTANGLE_ROUNDING_FACTOR * 100) / 100;
			inset = Math.max(inset, Math.min(w * f, h * f));
		}
		
		// Crisp rendering of inner lines
		inset = Math.round(inset);
		
		c.begin();
		c.moveTo(x + inset, y);
		c.lineTo(x + inset, y + h);
		c.moveTo(x + w - inset, y);
		c.lineTo(x + w - inset, y + h);
		c.end();
		c.stroke();
		mxRectangleShape.prototype.paintForeground.apply(this, arguments);
	};

	mxCellRenderer.registerShape('process', ProcessShape);
	//Register the same shape with another name for backwards compatibility
	mxCellRenderer.registerShape('process2', ProcessShape);
	
	// Transparent Shape
	function TransparentShape()
	{
		mxRectangleShape.call(this);
	};

	mxUtils.extend(TransparentShape, mxRectangleShape);

	TransparentShape.prototype.paintBackground = function(c, x, y, w, h)
	{
		c.setFillColor(mxConstants.NONE);
		c.rect(x, y, w, h);
		c.fill();
	};

	TransparentShape.prototype.paintForeground = function(c, x, y, w, h) 	{ };

	TransparentShape.prototype.isGlassable = function()
	{
		return false;
	};

	mxCellRenderer.registerShape('transparent', TransparentShape);

	// Callout shape
	function CalloutShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(CalloutShape, mxHexagon);

	CalloutShape.prototype.size = 30;

	CalloutShape.prototype.position = 0.5;

	CalloutShape.prototype.position2 = 0.5;

	CalloutShape.prototype.base = 20;

	CalloutShape.prototype.getLabelMargins = function()
	{
		return new mxRectangle(0, 0, 0, parseFloat(mxUtils.getValue(
			this.style, 'size', this.size)) * this.scale);
	};

	CalloutShape.prototype.isRoundable = function()
	{
		return true;
	};

	CalloutShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
		var s = Math.max(0, Math.min(h, parseFloat(mxUtils.getValue(this.style, 'size', this.size))));
		var dx = w * Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'position', this.position))));
		var dx2 = w * Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'position2', this.position2))));
		var base = Math.max(0, Math.min(w, parseFloat(mxUtils.getValue(this.style, 'base', this.base))));
		
		this.addPoints(c, [new mxPoint(0, 0), new mxPoint(w, 0), new mxPoint(w, h - s),
			new mxPoint(Math.min(w, dx + base), h - s), new mxPoint(dx2, h),
			new mxPoint(Math.max(0, dx), h - s), new mxPoint(0, h - s)],
			this.isRounded, arcSize, true, [4]);
	};

	mxCellRenderer.registerShape('callout', CalloutShape);

	// Wedge callout shape with a freely movable tip
	function WedgeCalloutShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(WedgeCalloutShape, mxActor);

	WedgeCalloutShape.prototype.tipX = -0.25;

	WedgeCalloutShape.prototype.tipY = 1;

	WedgeCalloutShape.prototype.base = 20;

	// Limits the tip offset relative to width and height to keep
	// bounding boxes finite for untrusted styles
	WedgeCalloutShape.prototype.maxTipOffset = 100;

	WedgeCalloutShape.prototype.isRoundable = function()
	{
		return true;
	};

	// Returns the clamped tip offset relative to width and height
	// as seen from the center of the bubble
	WedgeCalloutShape.prototype.getTipOffset = function()
	{
		var max = this.maxTipOffset;
		var tx = parseFloat(mxUtils.getValue(this.style, 'tipX', this.tipX));
		var ty = parseFloat(mxUtils.getValue(this.style, 'tipY', this.tipY));

		return new mxPoint(Math.max(-max, Math.min(max, (isFinite(tx)) ? tx : this.tipX)),
			Math.max(-max, Math.min(max, (isFinite(ty)) ? ty : this.tipY)));
	};

	// Returns the tail as {points: [base1, tip, base2], index: insertion
	// index in the clockwise bubble path} in local coordinates, or null
	// if the tip is inside of the bubble
	WedgeCalloutShape.prototype.getTailPoints = function(w, h)
	{
		var tip = this.getTipOffset();
		var dx = tip.x * w;
		var dy = tip.y * h;

		if (Math.abs(dx) <= w / 2 && Math.abs(dy) <= h / 2)
		{
			return null;
		}

		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
		var base = parseFloat(mxUtils.getValue(this.style, 'base', this.base));
		base = (isFinite(base)) ? Math.max(0, base) : this.base;
		var inset = (this.isRounded) ? arcSize : 0;
		var tp = new mxPoint(w / 2 + dx, h / 2 + dy);

		if (Math.abs(dx) * h >= Math.abs(dy) * w && dx != 0)
		{
			// Tail exits through the left or right side
			inset = Math.min(inset, h / 2);
			var hb = Math.max(0, Math.min(base, h - 2 * inset)) / 2;
			var ey = h / 2 + dy * (w / 2) / Math.abs(dx);
			ey = Math.max(inset + hb, Math.min(h - inset - hb, ey));

			return (dx > 0) ?
				{points: [new mxPoint(w, ey - hb), tp, new mxPoint(w, ey + hb)], index: 2} :
				{points: [new mxPoint(0, ey + hb), tp, new mxPoint(0, ey - hb)], index: 4};
		}
		else
		{
			// Tail exits through the top or bottom side
			inset = Math.min(inset, w / 2);
			var hb = Math.max(0, Math.min(base, w - 2 * inset)) / 2;
			var ex = w / 2 + dx * (h / 2) / Math.abs(dy);
			ex = Math.max(inset + hb, Math.min(w - inset - hb, ex));

			return (dy > 0) ?
				{points: [new mxPoint(ex + hb, h), tp, new mxPoint(ex - hb, h)], index: 3} :
				{points: [new mxPoint(ex - hb, 0), tp, new mxPoint(ex + hb, 0)], index: 1};
		}
	};

	WedgeCalloutShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
		var pts = [new mxPoint(0, 0), new mxPoint(w, 0), new mxPoint(w, h), new mxPoint(0, h)];
		var tail = this.getTailPoints(w, h);
		var exclude = null;

		if (tail != null)
		{
			pts.splice.apply(pts, [tail.index, 0].concat(tail.points));
			exclude = [tail.index, tail.index + 1, tail.index + 2];
		}

		this.addPoints(c, pts, this.isRounded, arcSize, true, exclude);
	};

	// Adds the tail tip to the bounding box so that exports and fit
	// include the tail. Must apply the same transform as
	// mxShape.updateTransform: mirror at the center of the unrotated
	// paint bounds, then rotation by getShapeRotation around that center.
	WedgeCalloutShape.prototype.getShapeBoundingBox = function()
	{
		var bbox = mxShape.prototype.getShapeBoundingBox.apply(this, arguments);

		if (bbox != null && this.bounds != null)
		{
			// Tail points use unscaled coordinates like in redrawPath
			var b = this.createBoundingBox();
			var s = this.scale;
			var w = b.width / s;
			var h = b.height / s;
			var tail = this.getTailPoints(w, h);

			if (tail != null)
			{
				var tp = tail.points[1];
				var cx = b.x + b.width / 2;
				var cy = b.y + b.height / 2;
				var rect = new mxRectangle(
					cx + (tp.x - w / 2) * s * ((this.flipH) ? -1 : 1),
					cy + (tp.y - h / 2) * s * ((this.flipV) ? -1 : 1), 0, 0);
				this.augmentBoundingBox(rect);

				// The miter join at an acute tip extends up to
				// min(miterlimit, 1 / sin(a / 2)) * strokewidth / 2
				// beyond the tip where a is the tip angle (the canvas
				// miterlimit is 10, see mxAbstractCanvas2D.createState)
				var v1x = tail.points[0].x - tp.x;
				var v1y = tail.points[0].y - tp.y;
				var v2x = tail.points[2].x - tp.x;
				var v2y = tail.points[2].y - tp.y;
				var n1 = Math.sqrt(v1x * v1x + v1y * v1y);
				var n2 = Math.sqrt(v2x * v2x + v2y * v2y);

				if (n1 > 0 && n2 > 0)
				{
					var cos = Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / (n1 * n2)));
					var sinHalf = Math.sqrt((1 - cos) / 2);
					var miter = (sinHalf > 0) ? Math.min(10, 1 / sinHalf) : 10;
					rect.grow((miter - 1) * this.strokewidth * this.scale / 2);
				}

				var rot = this.getShapeRotation();

				if (rot != 0)
				{
					rect = mxUtils.getBoundingBox(rect, rot, new mxPoint(cx, cy));
				}

				bbox.add(rect);
			}
		}

		return bbox;
	};

	mxCellRenderer.registerShape('wedgeCallout', WedgeCalloutShape);

	// Step shape
	function StepShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(StepShape, mxActor);

	StepShape.prototype.size = 0.2;

	StepShape.prototype.fixedSize = 20;

	StepShape.prototype.isRoundable = function()
	{
		return true;
	};

	StepShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var fixed = mxUtils.getValue(this.style, 'fixedSize', '0') != '0';
		var s = (fixed) ? Math.max(0, Math.min(w, parseFloat(mxUtils.getValue(this.style, 'size', this.fixedSize)))) :
			w * Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'size', this.size))));
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
		this.addPoints(c, [new mxPoint(0, 0), new mxPoint(w - s, 0), new mxPoint(w, h / 2), new mxPoint(w - s, h),
		                   new mxPoint(0, h), new mxPoint(s, h / 2)], this.isRounded, arcSize, true);
		c.end();
	};

	mxCellRenderer.registerShape('step', StepShape);

	// Hexagon shape
	function HexagonShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(HexagonShape, mxHexagon);

	HexagonShape.prototype.size = 0.25;

	HexagonShape.prototype.fixedSize = 20;

	HexagonShape.prototype.isRoundable = function()
	{
		return true;
	};
	HexagonShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var fixed = mxUtils.getValue(this.style, 'fixedSize', '0') != '0';
		var s = (fixed) ? Math.max(0, Math.min(w * 0.5, parseFloat(mxUtils.getValue(this.style, 'size', this.fixedSize)))) :
			w * Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'size', this.size))));
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
		this.addPoints(c, [new mxPoint(s, 0), new mxPoint(w - s, 0), new mxPoint(w, 0.5 * h), new mxPoint(w - s, h),
		                   new mxPoint(s, h), new mxPoint(0, 0.5 * h)], this.isRounded, arcSize, true);
	};

	mxCellRenderer.registerShape('hexagon', HexagonShape);

	// Plus Shape
	function PlusShape()
	{
		mxRectangleShape.call(this);
	};

	mxUtils.extend(PlusShape, mxRectangleShape);

	PlusShape.prototype.isHtmlAllowed = function()
	{
		return false;
	};

	PlusShape.prototype.paintForeground = function(c, x, y, w, h)
	{
		var border = Math.min(w / 5, h / 5) + 1;
		
		c.begin();
		c.moveTo(x + w / 2, y + border);
		c.lineTo(x + w / 2, y + h - border);
		c.moveTo(x + border, y + h / 2);
		c.lineTo(x + w - border, y + h / 2);
		c.end();
		c.stroke();
		mxRectangleShape.prototype.paintForeground.apply(this, arguments);
	};

	mxCellRenderer.registerShape('plus', PlusShape);
	
	// Overrides painting of rhombus shape to allow for double style
	var mxRhombusPaintVertexShape = mxRhombus.prototype.paintVertexShape;
	mxRhombus.prototype.getLabelBounds = function(rect)
	{
		if (this.style != null && this.style['double'] == 1)
		{
			var margin = (Math.max(2, this.strokewidth + 1) * 2 + parseFloat(
				this.style[mxConstants.STYLE_MARGIN] || 0)) * this.scale;

			return new mxRectangle(rect.x + margin, rect.y + margin,
				rect.width - 2 * margin, rect.height - 2 * margin);
		}

		return rect;
	};
	mxRhombus.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		mxRhombusPaintVertexShape.apply(this, arguments);

		// Stash original bounds; double-handling below mutates x, y, w, h.
		// Indicator shapes of labels have no style.
		var gx = x, gy = y, gw = w, gh = h;

		if (!this.outline && this.style != null && this.style['double'] == 1)
		{
			var margin = Math.max(2, this.strokewidth + 1) * 2 +
				parseFloat(this.style[mxConstants.STYLE_MARGIN] || 0);
			x += margin;
			y += margin;
			w -= 2 * margin;
			h -= 2 * margin;

			if (w > 0 && h > 0)
			{
				c.setShadow(false);

				// Workaround for closure compiler bug where the lines with x and y above
				// are removed if arguments is used as second argument in call below.
				mxRhombusPaintVertexShape.apply(this, [c, x, y, w, h]);
			}
		}

		if (this.glass && !this.outline && this.fill != null && this.fill != mxConstants.NONE)
		{
			this.paintGlassEffect(c, gx, gy, gw, gh, 0);
		}
	};

	// Refactors paintGlassEffect to delegate path drawing to a paintGlassEffectPath hook,
	// allowing non-rectangular shapes (ellipse, rhombus) to provide silhouette-matching paths.
	mxShape.prototype.paintGlassEffect = function(c, x, y, w, h, arc)
	{
		var sw = Math.ceil(this.strokewidth / 2);
		c.setGradient('#ffffff', '#ffffff', x, y, w, h * 0.6, 'south', 0.9, 0.1);
		c.begin();
		this.paintGlassEffectPath(c, x, y, w, h, sw, arc);
		c.close();
		c.fill();
	};

	mxShape.prototype.paintGlassEffectPath = function(c, x, y, w, h, sw, arc)
	{
		arc += 2 * sw;

		if (this.isRounded)
		{
			c.moveTo(x - sw + arc, y - sw);
			c.quadTo(x - sw, y - sw, x - sw, y - sw + arc);
			c.lineTo(x - sw, y + h * 0.4);
			c.quadTo(x + w * 0.5, y + h * 0.7, x + w + sw, y + h * 0.4);
			c.lineTo(x + w + sw, y - sw + arc);
			c.quadTo(x + w + sw, y - sw, x + w + sw - arc, y - sw);
		}
		else
		{
			c.moveTo(x - sw, y - sw);
			c.lineTo(x - sw, y + h * 0.4);
			c.quadTo(x + w * 0.5, y + h * 0.7, x + w + sw, y + h * 0.4);
			c.lineTo(x + w + sw, y - sw);
		}
	};

	// Cubic bezier approximation of the top half of the ellipse, then a wave back through
	// the middle to close the highlight (matches the dip in the rectangular variant).
	mxEllipse.prototype.paintGlassEffectPath = function(c, x, y, w, h, sw, arc)
	{
		var kappa = 0.5522847498;
		var rx = w / 2 + sw;
		var ry = h / 2 + sw;
		var cx = x + w / 2;
		var cy = y + h / 2;

		c.moveTo(cx - rx, cy);
		c.curveTo(cx - rx, cy - ry * kappa, cx - rx * kappa, cy - ry, cx, cy - ry);
		c.curveTo(cx + rx * kappa, cy - ry, cx + rx, cy - ry * kappa, cx + rx, cy);
		c.quadTo(cx, cy + h * 0.2, cx - rx, cy);
	};

	mxRhombus.prototype.paintGlassEffectPath = function(c, x, y, w, h, sw, arc)
	{
		var hw = w / 2;
		var hh = h / 2;
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;

		this.addPoints(c, [new mxPoint(x, y + hh), new mxPoint(x + hw, y), new mxPoint(x + w, y + hh)],
			this.isRounded, arcSize, false);

		c.quadTo(x + hw, y + h * 0.7, x, y + hh);
	};

	var mxEllipsePaintVertexShape = mxEllipse.prototype.paintVertexShape;
	mxEllipse.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		mxEllipsePaintVertexShape.apply(this, arguments);

		if (this.glass && !this.outline && this.fill != null && this.fill != mxConstants.NONE)
		{
			this.paintGlassEffect(c, x, y, w, h, 0);
		}
	};

	// Adds glass support for the paintVertexShape overrides above
	mxEllipse.prototype.isGlassable = function()
	{
		return true;
	};

	mxRhombus.prototype.isGlassable = function()
	{
		return true;
	};

	// CompositeShape
	function ExtendedShape()
	{
		mxRectangleShape.call(this);
	};

	mxUtils.extend(ExtendedShape, mxRectangleShape);

	ExtendedShape.prototype.isHtmlAllowed = function()
	{
		return false;
	};
	ExtendedShape.prototype.getLabelBounds = function(rect)
	{
		if (this.style['double'] == 1)
		{
			var margin = (Math.max(2, this.strokewidth + 1) + parseFloat(
				this.style[mxConstants.STYLE_MARGIN] || 0)) * this.scale;
		
			return new mxRectangle(rect.x + margin, rect.y + margin,
				rect.width - 2 * margin, rect.height - 2 * margin);
		}
		
		return rect;
	};
	
	ExtendedShape.prototype.paintForeground = function(c, x, y, w, h)
	{
		if (this.style != null)
		{
			if (!this.outline && this.style['double'] == 1)
			{
				var margin = Math.max(2, this.strokewidth + 1) + parseFloat(this.style[mxConstants.STYLE_MARGIN] || 0);
				x += margin;
				y += margin;
				w -= 2 * margin;
				h -= 2 * margin;
				
				if (w > 0 && h > 0)
				{
					mxRectangleShape.prototype.paintBackground.apply(this, arguments);
				}
			}
			
			c.setDashed(false);
			
			// Draws the symbols defined in the style. The symbols are
			// numbered from 1...n. Possible postfixes are align,
			// verticalAlign, spacing, arcSpacing, width, height
			var counter = 0;
			var shape = null;
			
			do
			{
				shape = mxCellRenderer.defaultShapes[this.style['symbol' + counter]];
				
				if (shape != null)
				{
					var align = this.style['symbol' + counter + 'Align'];
					var valign = this.style['symbol' + counter + 'VerticalAlign'];
					var width = this.style['symbol' + counter + 'Width'];
					var height = this.style['symbol' + counter + 'Height'];
					var spacing = this.style['symbol' + counter + 'Spacing'] || 0;
					var vspacing = this.style['symbol' + counter + 'VSpacing'] || spacing;
					var arcspacing = this.style['symbol' + counter + 'ArcSpacing'];
					
					if (arcspacing != null)
					{
						var arcSize = this.getArcSize(w + this.strokewidth, h + this.strokewidth) * arcspacing;
						spacing += arcSize;
						vspacing += arcSize;
					}
					
					var x2 = x;
					var y2 = y;
					
					if (align == mxConstants.ALIGN_CENTER)
					{
						x2 += (w - width) / 2;
					}
					else if (align == mxConstants.ALIGN_RIGHT)
					{
						x2 += w - width - spacing;
					}
					else
					{
						x2 += spacing;
					}
					
					if (valign == mxConstants.ALIGN_MIDDLE)
					{
						y2 += (h - height) / 2;
					}
					else if (valign == mxConstants.ALIGN_BOTTOM)
					{
						y2 += h - height - vspacing;
					}
					else
					{
						y2 += vspacing;
					}
					
					c.save();
					
					// Small hack to pass style along into subshape
					var tmp = new shape();
					// TODO: Clone style and override settings (eg. strokewidth)
					tmp.style = this.style;
					shape.prototype.paintVertexShape.call(tmp, c, x2, y2, width, height);
					c.restore();
				}
				
				counter++;
			}
			while (shape != null);
		}
		
		// Paints glass effect
		mxRectangleShape.prototype.paintForeground.apply(this, arguments);
	};

	mxCellRenderer.registerShape('ext', ExtendedShape);
	
	// Tape Shape, supports size style
	function MessageShape()
	{
		mxCylinder.call(this);
	};

	mxUtils.extend(MessageShape, mxCylinder);

	MessageShape.prototype.redrawPath = function(path, x, y, w, h, isForeground)
	{
		if (isForeground)
		{
			path.moveTo(0, 0);
			path.lineTo(w / 2, h / 2);
			path.lineTo(w, 0);
			path.end();
		}
		else
		{
			path.moveTo(0, 0);
			path.lineTo(w, 0);
			path.lineTo(w, h);
			path.lineTo(0, h);
			path.close();
		}
	};

	mxCellRenderer.registerShape('message', MessageShape);
	
	// UML Actor Shape
	function UmlActorShape()
	{
		mxShape.call(this);
	};

	mxUtils.extend(UmlActorShape, mxShape);

	UmlActorShape.prototype.paintBackground = function(c, x, y, w, h)
	{
		c.translate(x, y);

		// Head
		c.ellipse(w / 4, 0, w / 2, h / 4);
		c.fillAndStroke();

		c.begin();
		c.moveTo(w / 2, h / 4);
		c.lineTo(w / 2, 2 * h / 3);
		
		// Arms
		c.moveTo(w / 2, h / 3);
		c.lineTo(0, h / 3);
		c.moveTo(w / 2, h / 3);
		c.lineTo(w, h / 3);
		
		// Legs
		c.moveTo(w / 2, 2 * h / 3);
		c.lineTo(0, h);
		c.moveTo(w / 2, 2 * h / 3);
		c.lineTo(w, h);
		c.end();
		
		c.stroke();
	};

	// Replaces existing actor shape
	mxCellRenderer.registerShape('umlActor', UmlActorShape);
	
	////////////// UML Boundary Shape ///////////////
	function UmlBoundaryShape()
	{
		mxShape.call(this);
	};
	mxUtils.extend(UmlBoundaryShape, mxShape);

	UmlBoundaryShape.prototype.getLabelMargins = function(rect)
	{
		return new mxRectangle(rect.width / 6, 0, 0, 0);
	};

	UmlBoundaryShape.prototype.paintBackground = function(c, x, y, w, h)
	{
		c.translate(x, y);
		
		// Base line
		c.begin();
		c.moveTo(0, h / 4);
		c.lineTo(0, h * 3 / 4);
		c.end();
		c.stroke();
		
		// Horizontal line
		c.begin();
		c.moveTo(0, h / 2);
		c.lineTo(w / 6, h / 2);
		c.end();
		c.stroke();
		
		// Circle
		c.ellipse(w / 6, 0, w * 5 / 6, h);
		c.fillAndStroke();
	};

	mxCellRenderer.registerShape('umlBoundary', UmlBoundaryShape);

	// UML Entity Shape
	function UmlEntityShape()
	{
		mxEllipse.call(this);
	};

	mxUtils.extend(UmlEntityShape, mxEllipse);

	UmlEntityShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		mxEllipse.prototype.paintVertexShape.apply(this, arguments);
		
		c.begin();
		c.moveTo(x + w / 8, y + h);
		c.lineTo(x + w * 7 / 8, y + h);
		c.end();
		c.stroke();
	};

	mxCellRenderer.registerShape('umlEntity', UmlEntityShape);

	// UML Destroy Shape
	function UmlDestroyShape()
	{
		mxShape.call(this);
	};

	mxUtils.extend(UmlDestroyShape, mxShape);

	UmlDestroyShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		c.translate(x, y);

		c.begin();
		c.moveTo(w, 0);
		c.lineTo(0, h);
		c.moveTo(0, 0);
		c.lineTo(w, h);
		c.end();
		c.stroke();
	};

	mxCellRenderer.registerShape('umlDestroy', UmlDestroyShape);
	
	// UML Control Shape
	function UmlControlShape()
	{
		mxShape.call(this);
	};

	mxUtils.extend(UmlControlShape, mxShape);

	UmlControlShape.prototype.getLabelBounds = function(rect)
	{
		return new mxRectangle(rect.x, rect.y + rect.height / 8, rect.width, rect.height * 7 / 8);
	};

	UmlControlShape.prototype.paintBackground = function(c, x, y, w, h)
	{
		c.translate(x, y);

		// Upper line
		c.begin();
		c.moveTo(w * 3 / 8, h / 8 * 1.1);
		c.lineTo(w * 5 / 8, 0);
		c.end();
		c.stroke();
		
		// Circle
		c.ellipse(0, h / 8, w, h * 7 / 8);
		c.fillAndStroke();
	};
	UmlControlShape.prototype.paintForeground = function(c, x, y, w, h)
	{
		// Lower line
		c.begin();
		c.moveTo(w * 3 / 8, h / 8 * 1.1);
		c.lineTo(w * 5 / 8, h / 4);
		c.end();
		c.stroke();
	};

	// Replaces existing actor shape
	mxCellRenderer.registerShape('umlControl', UmlControlShape);

	// Sequence-diagram participant icon shapes (mermaid `participant Foo
	// @{"type":"boundary"}` etc.). The standalone umlBoundary/umlControl/
	// umlEntity shapes stretch to fill their bounding box, which inside a
	// 150px-wide lifeline header produces a giant ellipse. The seq*
	// variants paint the existing icon at a fixed pixel size centered
	// horizontally so it reads as a small circle (~44 px) above the
	// participant label, matching mermaid v11's drawActorTypeBoundary /
	// drawActorTypeControl / drawActorTypeEntity output.
	function makeSeqIcon(IconCtor, iconSize)
	{
		function S() { mxShape.call(this); };
		mxUtils.extend(S, mxShape);
		S.prototype.iconSize = iconSize;
		S.prototype.paintBackground = function(c, x, y, w, h)
		{
			var size = Math.min(this.iconSize, w, h);
			var cx = x + (w - size) / 2;
			// Some icon shapes override paintVertexShape directly (e.g.
			// UmlEntityShape extends mxEllipse and adds the bottom line
			// in paintVertexShape — it has no paintBackground). Prefer
			// the override when present, fall back to the
			// paintBackground/paintForeground pair otherwise.
			if (IconCtor.prototype.hasOwnProperty('paintVertexShape'))
			{
				IconCtor.prototype.paintVertexShape.call(this, c, cx, y, size, size);
			}
			else
			{
				IconCtor.prototype.paintBackground.call(this, c, cx, y, size, size);
				if (typeof IconCtor.prototype.paintForeground === 'function')
				{
					IconCtor.prototype.paintForeground.call(this, c, cx, y, size, size);
				}
			}
		};
		return S;
	};

	// Mermaid's drawActorTypeBoundary renders a wider non-square icon:
	// a 20-px-tall vertical bar with a 40-px horizontal handler joining
	// it to a 44-px-diameter circle on the right. Total width ≈ 84,
	// total height = circle diameter = 44 (centered vertically). The
	// generic UmlBoundaryShape is a single square cell that bakes the
	// handler at w/6, which collapses the visible handler to ~7 px when
	// hosted inside makeSeqIcon's 44×44 square — visibly different from
	// the ref. The custom shape below mirrors mermaid's proportions.
	function SeqBoundaryShape() { mxShape.call(this); };
	mxUtils.extend(SeqBoundaryShape, mxShape);
	SeqBoundaryShape.prototype.iconSize = 44;
	SeqBoundaryShape.prototype.paintBackground = function(c, x, y, w, h)
	{
		var size = Math.min(this.iconSize, w, h);
		var circleR = size / 2;
		// Handler ~ size*0.9 — close to mermaid's 40 px on a 44 px icon.
		var handlerW = size * 0.9;
		// Bar ~ size*0.45 (mermaid: 20 on 44).
		var barH = size * 0.45;
		// Mermaid centers the CIRCLE on the lifeline (cx = actor.centerX).
		// The bar+handler extend to the LEFT of the circle. Anchor the
		// circle's center on the cell's horizontal center so the lifeline
		// — drawn at x+w/2 by UmlLifeline — passes through the circle's
		// midpoint. Previously the whole shape (bar+handler+circle) was
		// centered on the cell, putting the circle ~handlerW/2 right of
		// the lifeline, which read as misaligned.
		var circleCx = x + w / 2;
		var circleX = circleCx - circleR;
		var cy = y + size / 2;
		// Handler ends just inside the circle's left edge so the line
		// visually meets the circle (mermaid: handler 40 wide, circle r=22,
		// handler-end is ~7 px past circle's left edge).
		var handlerEndX = circleX + handlerW * 0.175;
		var leftX = handlerEndX - handlerW;

		// Vertical bar at the left
		c.begin();
		c.moveTo(leftX, cy - barH / 2);
		c.lineTo(leftX, cy + barH / 2);
		c.end();
		c.stroke();

		// Horizontal handler from bar to circle
		c.begin();
		c.moveTo(leftX, cy);
		c.lineTo(handlerEndX, cy);
		c.end();
		c.stroke();

		// Circle centered on the cell's horizontal center
		c.ellipse(circleX, y, size, size);
		c.fillAndStroke();
	};
	mxCellRenderer.registerShape('seqBoundary', SeqBoundaryShape);
	mxCellRenderer.registerShape('seqControl', makeSeqIcon(UmlControlShape, 44));
	mxCellRenderer.registerShape('seqEntity', makeSeqIcon(UmlEntityShape, 44));

	// Mermaid sequence-diagram queue actor type — horizontal cylinder
	// rendered as a stadium pill with an inner arc on the right showing
	// depth. Mirrors drawActorTypeQueue in mermaid.js: rx = ry/(2.5+h/50)
	// where ry = h/2.
	function SeqQueueShape() { mxShape.call(this); };
	mxUtils.extend(SeqQueueShape, mxShape);
	SeqQueueShape.prototype.paintBackground = function(c, x, y, w, h)
	{
		var ry = h / 2;
		var rx = ry / (2.5 + h / 50);
		c.save();
		c.translate(x, y);

		c.begin();
		c.moveTo(rx, 0);
		c.lineTo(w - rx, 0);
		c.arcTo(rx, ry, 0, 0, 1, w - rx, h);
		c.lineTo(rx, h);
		c.arcTo(rx, ry, 0, 0, 1, rx, 0);
		c.close();
		c.fillAndStroke();
		c.restore();
	};
	SeqQueueShape.prototype.paintForeground = function(c, x, y, w, h)
	{
		// Wrap in save/restore: paintBackground already accumulated a
		// translate(x, y) on the canvas and mxShape.paintVertexShape does
		// NOT save/restore between bg/fg, so without this guard the
		// foreground curve was committed at (2x, 2y) — visible in
		// docs-sequence-32 where the bottom queue's depth indicator
		// landed at y≈355 instead of inside the y=182–247 bottom box.
		var ry = h / 2;
		var rx = ry / (2.5 + h / 50);
		c.save();
		c.translate(x, y);

		c.begin();
		c.moveTo(w - rx, 0);
		c.arcTo(rx, ry, 0, 0, 0, w - rx, h);
		c.stroke();
		c.restore();
	};
	mxCellRenderer.registerShape('seqQueue', SeqQueueShape);

	// Mermaid sequence-diagram collections actor type — two stacked
	// rectangles with the back rect offset by (+6, -6) px (top-right)
	// so the "stack of papers" look extends up-and-to-the-right of the
	// labelled front rect.
	function SeqCollectionsShape() { mxShape.call(this); };
	mxUtils.extend(SeqCollectionsShape, mxShape);
	SeqCollectionsShape.prototype.paintBackground = function(c, x, y, w, h)
	{
		var off = 6;
		c.rect(x + off, y - off, w, h);
		c.fillAndStroke();
		c.rect(x, y, w, h);
		c.fillAndStroke();
	};
	mxCellRenderer.registerShape('seqCollections', SeqCollectionsShape);

	// Mermaid sequence-diagram database actor type — vertical cylinder
	// painted at w/3 size (mirrors mermaid drawActorTypeDatabase: w4 = h3
	// = w/3, rx = w4/2, ry = rx/(2.5+w4/50)). Cylinder centered horizontally;
	// label sits below in the remaining height.
	function SeqDatabaseShape() { mxShape.call(this); };
	mxUtils.extend(SeqDatabaseShape, mxShape);
	SeqDatabaseShape.prototype.paintBackground = function(c, x, y, w, h)
	{
		var iconW = w / 3;
		var iconH = w / 3;
		var rx = iconW / 2;
		var ry = rx / (2.5 + iconW / 50);
		var cx = x + (w - iconW) / 2;

		// Mermaid path: M(0,ry) a(rx,ry,...,w,0) a(rx,ry,...,-w,0) l(0,h-2ry)
		// a(rx,ry,...,w,0) l(0,-(h-2ry)). First two arcs draw the top "lid"
		// (full ellipse), sides + bottom arc complete the cylinder.
		c.translate(cx, y);

		c.begin();
		c.moveTo(0, ry);
		c.arcTo(rx, ry, 0, 0, 0, iconW, ry);
		c.arcTo(rx, ry, 0, 0, 0, 0, ry);
		c.lineTo(0, iconH - ry);
		c.arcTo(rx, ry, 0, 0, 0, iconW, iconH - ry);
		c.lineTo(iconW, ry);
		c.fillAndStroke();
	};
	mxCellRenderer.registerShape('seqDatabase', SeqDatabaseShape);

	// Mermaid sequence-diagram actor (`actor Foo` — stick figure). The
	// stock umlActor stretches with the cell, producing a 75-px-wide
	// head + arms in a 150 px lifeline header. Mermaid renders a fixed
	// ~50 x 60 px stick figure: head circle r=15 at the top, torso 20 px,
	// arms 36 px wide at mid-torso, legs splaying to 17 px below torso.
	function SeqActorStickShape() { mxShape.call(this); };
	mxUtils.extend(SeqActorStickShape, mxShape);
	SeqActorStickShape.prototype.paintBackground = function(c, x, y, w, h)
	{
		var headR = 15;
		var torsoH = 20;
		var armsW = 36;
		var legsH = 15;
		var legsW = 32;
		var iconH = headR * 2 + torsoH + legsH;
		var cx = x + w / 2;
		// Mermaid's stick figure starts ~5 px above the actor cell top
		// (head overflows upward) and ends well above the cell bottom,
		// leaving the bottom band free for the label. Anchor to the top
		// of the cell so callers can size cell.height = iconH + labelH
		// and put the label in the empty bottom — this matches the ref
		// instead of centering the figure (which makes the label
		// overlap the legs when cell.h == iconH).
		var topY = y;
		var headCY = topY + headR;
		var torsoTop = headCY + headR;
		var torsoBot = torsoTop + torsoH;
		var armsY = torsoTop + torsoH / 2;
		var legsBot = torsoBot + legsH;

		c.ellipse(cx - headR, headCY - headR, headR * 2, headR * 2);
		c.fillAndStroke();

		c.begin();
		c.moveTo(cx, torsoTop);
		c.lineTo(cx, torsoBot);
		c.moveTo(cx - armsW / 2, armsY);
		c.lineTo(cx + armsW / 2, armsY);
		c.moveTo(cx, torsoBot);
		c.lineTo(cx - legsW / 2, legsBot);
		c.moveTo(cx, torsoBot);
		c.lineTo(cx + legsW / 2, legsBot);
		c.stroke();
	};
	mxCellRenderer.registerShape('seqActorStick', SeqActorStickShape);

	// UML Lifeline Shape
	function UmlLifeline()
	{
		mxRectangleShape.call(this);
	};

	mxUtils.extend(UmlLifeline, mxRectangleShape);

	UmlLifeline.prototype.size = 40;

	UmlLifeline.prototype.isHtmlAllowed = function()
	{
		return false;
	};

	// lifelineMirror=1 repeats the head (participant box or icon plus a
	// painted copy of the label) at the foot of the cell, so a single
	// lifeline cell renders both participant ends of a UML sequence
	// column. Off by default for backward compatibility.
	UmlLifeline.prototype.isMirrored = function()
	{
		return mxUtils.getValue(this.style, 'lifelineMirror', '0') == '1';
	};

	// Head (and mirrored foot) height. With lifelineMirror=1 the head is
	// clamped to half the cell height so head and foot never overlap.
	UmlLifeline.prototype.getHeadSize = function(h)
	{
		return Math.max(0, Math.min(this.isMirrored() ? h / 2 : h,
			parseFloat(mxUtils.getValue(this.style, 'size', this.size))));
	};

	UmlLifeline.prototype.getLabelBounds = function(rect)
	{
		var size = Math.max(0, Math.min(this.isMirrored() ? rect.height / 2 : rect.height,
			parseFloat(mxUtils.getValue(this.style, 'size', this.size)) * this.scale));

		return new mxRectangle(rect.x, rect.y, rect.width, size);
	};

	UmlLifeline.prototype.paintBackground = function(c, x, y, w, h)
	{
		var size = this.getHeadSize(h);
		var mirror = this.isMirrored();
		var participant = mxUtils.getValue(this.style, 'participant');

		if (participant == null || this.state == null)
		{
			mxRectangleShape.prototype.paintBackground.call(this, c, x, y, w, size);

			if (mirror)
			{
				mxRectangleShape.prototype.paintBackground.call(this, c, x, y + h - size, w, size);
			}
		}
		else
		{
			var ctor = this.state.view.graph.cellRenderer.getShape(participant);

			if (ctor != null && ctor != UmlLifeline)
			{
				var shape = new ctor();
				shape.apply(this.state);
				c.save();
				shape.paintVertexShape(c, x, y, w, size);
				c.restore();

				if (mirror)
				{
					c.save();
					shape.paintVertexShape(c, x, y + h - size, w, size);
					c.restore();
				}
			}
		}

		var lineEnd = mirror ? h - size : h;

		if (size < lineEnd)
		{
			c.setDashed(mxUtils.getValue(this.style, 'lifelineDashed', '1') == '1');

			// Optional color of the line, eg. Mermaid 12's redux themes draw a
			// palette-colored head over a line in the ink color
			var lifelineColor = mxUtils.getValue(this.style, 'lifelineColor', null);

			if (lifelineColor != null)
			{
				c.setStrokeColor(lifelineColor);
			}

			c.begin();
			c.moveTo(x + w / 2, y + size);
			c.lineTo(x + w / 2, y + lineEnd);
			c.end();
			c.stroke();
		}
	};
	UmlLifeline.prototype.paintForeground = function(c, x, y, w, h)
	{
		// When a custom participant shape (seqQueue, seqCollections,
		// seqDatabase, …) is rendering inside the head area, IT owns
		// the outline — overlaying the default rectangle stroke leaves
		// a stray rect around the icon (visible on docs-sequence-32's
		// queue-typed Alice top vs the matching bottom box).
		var participant = mxUtils.getValue(this.style, 'participant');
		var size = this.getHeadSize(h);
		var mirror = this.isMirrored();

		if (participant == null)
		{
			mxRectangleShape.prototype.paintForeground.call(this, c, x, y, w, Math.min(h, size));

			if (mirror)
			{
				mxRectangleShape.prototype.paintForeground.call(this, c, x, y + h - size, w, size);
			}
		}

		if (mirror)
		{
			this.paintMirrorLabel(c, x, y + h - size, w, size);
		}
	};

	// Paints a copy of the cell's label into the mirrored foot box. The
	// regular (editable) label stays in the head via getLabelBounds; the
	// copy follows the style's align/verticalAlign/spacing keys so the
	// foot text lands exactly like the head text (e.g. typed sequence
	// actors use verticalAlign=bottom;spacingBottom=4 to sit below the
	// icon, capsule types center it).
	UmlLifeline.prototype.paintMirrorLabel = function(c, x, y, w, h)
	{
		var label = (this.state != null) ?
			this.state.view.graph.getLabel(this.state.cell) : null;

		// Remember what was painted so the renderer invalidates the shape
		// when only the value changes (see isShapeInvalid override below).
		this.mirrorLabelValue = label;

		if (label == null || label == '')
		{
			return;
		}

		c.setFontColor(mxUtils.getValue(this.style, mxConstants.STYLE_FONTCOLOR, 'black'));
		c.setFontBackgroundColor(mxUtils.getValue(this.style, mxConstants.STYLE_LABEL_BACKGROUNDCOLOR, null));
		var borderWidth = parseFloat(mxUtils.getValue(this.style, mxConstants.STYLE_LABEL_BORDER_WIDTH, 1));
		c.setFontBorderColor((isNaN(borderWidth) || borderWidth > 0) ? mxUtils.getValue(this.style,
			mxConstants.STYLE_LABEL_BORDERCOLOR, null) : null);
		c.setFontBorderWidth(borderWidth);
		c.setFontFamily(mxUtils.getValue(this.style, mxConstants.STYLE_FONTFAMILY, mxConstants.DEFAULT_FONTFAMILY));
		c.setFontSize(parseFloat(mxUtils.getValue(this.style, mxConstants.STYLE_FONTSIZE, mxConstants.DEFAULT_FONTSIZE)));
		c.setFontStyle(parseInt(mxUtils.getValue(this.style, mxConstants.STYLE_FONTSTYLE, 0)));

		var align = mxUtils.getValue(this.style, mxConstants.STYLE_ALIGN, mxConstants.ALIGN_CENTER);
		var valign = mxUtils.getValue(this.style, mxConstants.STYLE_VERTICAL_ALIGN, mxConstants.ALIGN_MIDDLE);
		var spacing = parseInt(mxUtils.getValue(this.style, mxConstants.STYLE_SPACING, 2));
		var spacingTop = parseFloat(mxUtils.getValue(this.style, mxConstants.STYLE_SPACING_TOP, 0)) + spacing;
		var spacingBottom = parseFloat(mxUtils.getValue(this.style, mxConstants.STYLE_SPACING_BOTTOM, 0)) + spacing;
		var spacingLeft = parseFloat(mxUtils.getValue(this.style, mxConstants.STYLE_SPACING_LEFT, 0)) + spacing;
		var spacingRight = parseFloat(mxUtils.getValue(this.style, mxConstants.STYLE_SPACING_RIGHT, 0)) + spacing;

		// Top/bottom anchors carry the same 1 px inset mxText applies to
		// its label bounds, so the copy lines up with a real cell label.
		var tx = (align == mxConstants.ALIGN_LEFT) ? x + spacingLeft :
			((align == mxConstants.ALIGN_RIGHT) ? x + w - spacingRight : x + w / 2);
		var ty = (valign == mxConstants.ALIGN_TOP) ? y + spacingTop + 1 :
			((valign == mxConstants.ALIGN_BOTTOM) ? y + h - spacingBottom - 1 : y + h / 2);

		var wrap = mxUtils.getValue(this.style, mxConstants.STYLE_WHITE_SPACE, null) == 'wrap';
		var format = mxUtils.getValue(this.style, 'html', '0') == '1' ? 'html' : '';

		// Painting the raw label straight onto the canvas bypasses the HTML
		// sanitization the normal label path applies in getLabelValue, so a
		// crafted html=1 label would inject script into the foot copy (XSS).
		// Sanitize here to match the head label; plain text is escaped by
		// the canvas and needs no extra handling. Style elements are scoped
		// as in getLabelValue, as they would apply to the whole document.
		if (format == 'html')
		{
			label = Graph.scopeHtmlStyles(Graph.sanitizeHtml(label));
		}

		c.text(tx, ty, wrap ? w - spacingLeft - spacingRight : 0, 0, label,
			align, valign, wrap, format, null, false, 0, null);
	};

	mxCellRenderer.registerShape('umlLifeline', UmlLifeline);

	// Shape repaints are skipped when only the cell value changes, which
	// would leave the painted foot copy of a lifelineMirror label stale
	// after in-place edits. Only shapes that painted a mirror label carry
	// mirrorLabelValue, so the extra check is a no-op everywhere else.
	var cellRendererIsShapeInvalid = mxCellRenderer.prototype.isShapeInvalid;
	mxCellRenderer.prototype.isShapeInvalid = function(state, shape)
	{
		return cellRendererIsShapeInvalid.apply(this, arguments) ||
			(shape.mirrorLabelValue !== undefined && shape.mirrorLabelValue !=
				state.view.graph.getLabel(state.cell));
	};
	
	// UML Frame Shape
	function UmlFrame()
	{
		mxShape.call(this);
	};

	mxUtils.extend(UmlFrame, mxShape);
	
	UmlFrame.prototype.width = 60;

	UmlFrame.prototype.height = 30;

	UmlFrame.prototype.corner = 10;

	UmlFrame.prototype.configurePointerEvents = function(c)
	{
		var bg = mxUtils.getValue(this.style, mxConstants.STYLE_SWIMLANE_FILLCOLOR, mxConstants.NONE);

		if (this.style != null && (bg == null ||
			bg == mxConstants.NONE || this.opacity == 0 ||
			this.fillOpacity == 0) && mxUtils.getValue(this.style,
			mxConstants.STYLE_POINTER_EVENTS, '1') == '0')
		{
			c.pointerEvents = false;
		}
	};

	UmlFrame.prototype.getLabelMargins = function(rect)
	{
		return new mxRectangle(0, 0,
			rect.width - (parseFloat(mxUtils.getValue(this.style, 'width', this.width) * this.scale)),
			rect.height - (parseFloat(mxUtils.getValue(this.style, 'height', this.height) * this.scale)));
	};

	UmlFrame.prototype.paintBackground = function(c, x, y, w, h)
	{
		var co = this.corner;
		var w0 = Math.min(w, Math.max(co, parseFloat(mxUtils.getValue(this.style, 'width', this.width))));
		var h0 = Math.min(h, Math.max(co * 1.5, parseFloat(mxUtils.getValue(this.style, 'height', this.height))));
		var bg = mxUtils.getValue(this.style, mxConstants.STYLE_SWIMLANE_FILLCOLOR, mxConstants.NONE);
		
		if (bg != mxConstants.NONE)
		{
			c.setFillColor(bg);
			c.rect(x, y, w, h);
			c.fill();
		}
		
		if (this.fill != null && this.fill != mxConstants.NONE && this.gradient && this.gradient != mxConstants.NONE)
		{
			var b = this.getGradientBounds(c, x, y, w, h);
			c.setGradient(this.fill, this.gradient, x, y, w, h, this.gradientDirection);
		}
		else
		{
			c.setFillColor(this.fill);
		}

		// Label part handles events
		c.pointerEvents = true;

		c.begin();
		c.moveTo(x, y);
		c.lineTo(x + w0, y);
		c.lineTo(x + w0, y + Math.max(0, h0 - co * 1.5));
		c.lineTo(x + Math.max(0, w0 - co), y + h0);
		c.lineTo(x, y + h0);
		c.close();
		c.fillAndStroke();

		this.configurePointerEvents(c);
		
		c.begin();
		c.moveTo(x + w0, y);
		c.lineTo(x + w, y);
		c.lineTo(x + w, y + h);
		c.lineTo(x, y + h);
		c.lineTo(x, y + h0);
		c.stroke();
	};

	mxCellRenderer.registerShape('umlFrame', UmlFrame);
		
	mxPerimeter.CenterPerimeter = function (bounds, vertex, next, orthogonal)
	{
		return new mxPoint(bounds.getCenterX(), bounds.getCenterY());
	};
	
	mxStyleRegistry.putValue('centerPerimeter', mxPerimeter.CenterPerimeter);
	
	mxPerimeter.LifelinePerimeter = function (bounds, vertex, next, orthogonal)
	{
		var size = UmlLifeline.prototype.size;
		var max = bounds.y + bounds.height;

		if (vertex != null)
		{
			size = mxUtils.getValue(vertex.style, 'size', size) * vertex.view.scale;

			// Connections stay on the body line, off the mirrored foot box
			if (mxUtils.getValue(vertex.style, 'lifelineMirror', '0') == '1')
			{
				max -= size;
			}
		}

		var px = vertex.view.getPixelSize();
		var sw = (parseFloat(vertex.style[mxConstants.STYLE_STROKEWIDTH] || 1) * vertex.view.scale / 2) - px;

		if (next.x < bounds.getCenterX())
		{
			sw += px;
			sw *= -1;
		}

		return new mxPoint(bounds.getCenterX() + sw, Math.min(max,
				Math.max(bounds.y + size, next.y)));
	};
	
	mxStyleRegistry.putValue('lifelinePerimeter', mxPerimeter.LifelinePerimeter);
	
	mxPerimeter.OrthogonalPerimeter = function (bounds, vertex, next, orthogonal)
	{
		orthogonal = true;
		
		return mxPerimeter.RectanglePerimeter.apply(this, arguments);
	};
	
	mxStyleRegistry.putValue('orthogonalPerimeter', mxPerimeter.OrthogonalPerimeter);

	/**
	 * Returns the topmost (top is true) or bottommost y at which the given
	 * terminal state anchors a connection, by probing its perimeter far above
	 * or below the shape. Works for any perimeter (lifelinePerimeter clamps to
	 * the body below the head, orthogonalPerimeter to the shape bounds) and
	 * returns the shape center for a shape with no perimeter.
	 */
	var getSequenceAnchorY = function(view, terminal, top)
	{
		var far = terminal.getCenterY() + ((top) ? -1e5 : 1e5);
		var pt = view.getPerimeterPoint(terminal, new mxPoint(
			terminal.getCenterX(), far), false);

		return (pt != null) ? pt.y : ((top) ? terminal.y : terminal.y + terminal.height);
	};

	/**
	 * Returns the x for the routed point of a sequence message: the middle
	 * between the two terminals, pushed out of both. A point inside a terminal
	 * that uses an orthogonal perimeter (the activation bar is only 10px wide,
	 * so the middle can land inside it) is projected onto that terminal's top
	 * or bottom edge instead of its side, which would tilt the message.
	 */
	var getSequenceMessageX = function(source, target)
	{
		var x = (source.getCenterX() + target.getCenterX()) / 2;
		var dir = (source.getCenterX() <= target.getCenterX()) ? 1 : -1;

		var clear = function(terminal, side)
		{
			if (x > terminal.x && x < terminal.x + terminal.width)
			{
				var px = terminal.view.getPixelSize();
				x = (side > 0) ? terminal.x + terminal.width + px : terminal.x - px;
			}
		};

		clear(source, dir);
		clear(target, -dir);

		return x;
	};

	/**
	 * Routes a UML sequence message as a horizontal line at the message's own y.
	 *
	 * A message between two floating terminals has no y of its own: the
	 * floating endpoints are resolved against the opposite terminal's center
	 * (see mxGraphView.getNextPoint), so both ends collapse onto that center
	 * line and the message jumps to the vertical center of its terminals on
	 * every connect, reconnect and re-route. This style gives the message a y
	 * and emits it as the single routed point, which both floating endpoints
	 * then resolve against (lifelinePerimeter and orthogonalPerimeter both keep
	 * the y of the next point), so the message stays where it was put.
	 *
	 * The y is taken from, in order of precedence:
	 *
	 * 1. a pinned endpoint (exitX/entryX or a dangling terminal point), since
	 *    the routed point cannot move it and the message would kink,
	 * 2. the single waypoint, where Graph.setSequenceMessageY stores the
	 *    message y (the encoding the mermaid sequence renderer emits),
	 * 3. the middle between the two terminal centers, so a message with no
	 *    stored y (older diagram, cleared waypoints) is at least horizontal.
	 *
	 * For 2. and 3. the y is clamped to the vertical range both terminals can
	 * anchor in, so moving or shortening an activation bar keeps the message
	 * horizontal instead of tilting it towards the clamped end.
	 */
	mxEdgeStyle.SequenceMessage = function(state, source, target, points, result)
	{
		var view = state.view;
		var graph = view.graph;
		var pts = state.absolutePoints;
		var p0 = pts[0];
		var pe = pts[pts.length - 1];

		// A self-call (both ends on one lifeline) is a loop that leaves at the
		// y of the first waypoint (or pinned source) and returns at the y of the
		// last waypoint (or pinned target), at the x of the first waypoint. A
		// loop with more waypoints (eg. a curve) keeps them (see below).
		if (source != null && target != null && graph != null && graph.getSequenceLifeline != null &&
			(points == null || points.length <= 2) &&
			graph.getSequenceLifeline(source.cell) == graph.getSequenceLifeline(target.cell))
		{
			var size = graph.sequenceSelfCallSize * view.scale;
			var first = (points != null && points.length > 0 && points[0] != null) ?
				view.transformControlPoint(state, points[0]) : null;
			var last = (points != null && points.length > 1 && points[points.length - 1] != null) ?
				view.transformControlPoint(state, points[points.length - 1]) : null;
			var y1 = (p0 != null) ? p0.y : ((first != null) ? first.y : source.getCenterY());
			var y2 = (pe != null) ? pe.y : ((last != null) ? last.y : y1 + size);
			var x = (first != null) ? first.x : graph.getSequenceSelfCallPoints(source, y1, y2)[0].x;

			if (isFinite(x) && isFinite(y1) && isFinite(y2))
			{
				result.push(new mxPoint(x, y1));
				result.push(new mxPoint(x, y2));
			}

			return;
		}

		// Hand-routed message (more than one waypoint) or a self-message keeps
		// its waypoints, which are not used at all for a routed edge style
		if ((points != null && points.length > 1) ||
			source == null || target == null || source == target)
		{
			if (points != null)
			{
				for (var i = 0; i < points.length; i++)
				{
					if (points[i] != null)
					{
						result.push(view.transformControlPoint(state, points[i]));
					}
				}
			}

			return;
		}

		// Both ends pinned: the endpoints define the message, nothing to align
		if (p0 != null && pe != null)
		{
			return;
		}

		var y = null;

		if (p0 != null || pe != null)
		{
			var floating = (p0 != null) ? target : source;
			y = (p0 != null) ? p0.y : pe.y;

			// A pinned y out of reach of the floating end gives a straight line
			// (the floating end is clamped towards the pin) instead of a kink
			if (y < getSequenceAnchorY(view, floating, true) ||
				y > getSequenceAnchorY(view, floating, false))
			{
				return;
			}
		}
		else
		{
			var pt = (points != null && points.length > 0 && points[0] != null) ?
				view.transformControlPoint(state, points[0]) : null;

			// Ignores a stored y that is not a number (invalid input)
			y = (pt != null && isFinite(pt.y)) ? pt.y :
				(source.getCenterY() + target.getCenterY()) / 2;

			var top = Math.max(getSequenceAnchorY(view, source, true),
				getSequenceAnchorY(view, target, true));
			var bottom = Math.min(getSequenceAnchorY(view, source, false),
				getSequenceAnchorY(view, target, false));

			// Terminals with no common range give a straight line between them
			if (!(top <= bottom))
			{
				return;
			}

			y = Math.min(bottom, Math.max(top, y));
		}

		if (isFinite(y))
		{
			result.push(new mxPoint(getSequenceMessageX(source, target), y));
		}
	};

	mxStyleRegistry.putValue('sequenceEdgeStyle', mxEdgeStyle.SequenceMessage);

	// The middle handle of a sequence message moves its y, so there are no
	// virtual bends that would add a second waypoint and bend the message
	// (the edge style is set in mxEdgeHandler.refresh before this is called)
	if (typeof mxEdgeHandler !== 'undefined')
	{
		var sequenceCreateVirtualBends = mxEdgeHandler.prototype.createVirtualBends;

		mxEdgeHandler.prototype.createVirtualBends = function()
		{
			return (this.edgeStyle == mxEdgeStyle.SequenceMessage) ? [] :
				sequenceCreateVirtualBends.apply(this, arguments);
		};

		// A message is always straight, so its middle handle is never removed
		// for straightening it (see straightRemoveEnabled), and both corners of
		// a self-call take the x of the dragged corner (the loop is drawn at the
		// x of the first waypoint)
		var sequenceGetPreviewPoints = mxEdgeHandler.prototype.getPreviewPoints;

		mxEdgeHandler.prototype.getPreviewPoints = function(pt, me)
		{
			var straightRemoveEnabled = this.straightRemoveEnabled;
			var result = null;

			if (this.edgeStyle == mxEdgeStyle.SequenceMessage)
			{
				this.straightRemoveEnabled = false;
			}

			try
			{
				result = sequenceGetPreviewPoints.apply(this, arguments);
			}
			finally
			{
				this.straightRemoveEnabled = straightRemoveEnabled;
			}

			if (this.edgeStyle == mxEdgeStyle.SequenceMessage && !this.isSource &&
				!this.isTarget && result != null && result.length == 2 &&
				this.index > 0 && result[this.index - 1] != null &&
				this.graph.isSequenceSelfCall(this.state.cell))
			{
				var x = result[this.index - 1].x;

				// Copies the points, the unchanged one belongs to the geometry
				result = result.map(function(p)
				{
					return (p != null) ? new mxPoint(x, p.y) : p;
				});
			}

			return result;
		};
	}

	mxPerimeter.BackbonePerimeter = function (bounds, vertex, next, orthogonal)
	{
		var px = vertex.view.getPixelSize();
		var sw = (parseFloat(vertex.style[mxConstants.STYLE_STROKEWIDTH] || 1) * vertex.view.scale / 2) - px;
		
		if (vertex.style['backboneSize'] != null)
		{
			sw += (parseFloat(vertex.style['backboneSize']) * vertex.view.scale / 2) - px;
		}
		
		if (vertex.style[mxConstants.STYLE_DIRECTION] == 'south' ||
			vertex.style[mxConstants.STYLE_DIRECTION] == 'north')
		{
			if (next.x < bounds.getCenterX())
			{
				sw += px;
				sw *= -1;
			}
			
			return new mxPoint(bounds.getCenterX() + sw, Math.min(bounds.y + bounds.height,
					Math.max(bounds.y, next.y)));
		}
		else
		{
			if (next.y < bounds.getCenterY())
			{
				sw += px;
				sw *= -1;
			}
			
			return new mxPoint(Math.min(bounds.x + bounds.width, Math.max(bounds.x, next.x)),
				bounds.getCenterY() + sw);
		}
	};
	
	mxStyleRegistry.putValue('backbonePerimeter', mxPerimeter.BackbonePerimeter);

	/**
	 * Returns the outline of the given callout in the given bounds with sharp
	 * corners and the pointer, as painted in CalloutShape.redrawPath and turned
	 * for the direction of the shape.
	 */
	function getCalloutOutline(vertex, bounds)
	{
		var s = vertex.view.scale;
		var direction = mxUtils.getValue(vertex.style, mxConstants.STYLE_DIRECTION, mxConstants.DIRECTION_EAST);
		var vertical = direction == mxConstants.DIRECTION_NORTH || direction == mxConstants.DIRECTION_SOUTH;
		var w = (vertical) ? bounds.height : bounds.width;
		var h = (vertical) ? bounds.width : bounds.height;
		var size = Math.max(0, Math.min(h, parseFloat(mxUtils.getValue(vertex.style, 'size',
			CalloutShape.prototype.size)) * s));
		var dx = w * Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(vertex.style, 'position',
			CalloutShape.prototype.position))));
		var dx2 = w * Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(vertex.style, 'position2',
			CalloutShape.prototype.position2))));
		var base = Math.max(0, Math.min(w, parseFloat(mxUtils.getValue(vertex.style, 'base',
			CalloutShape.prototype.base)) * s));
		var pts = [new mxPoint(0, 0), new mxPoint(w, 0), new mxPoint(w, h - size),
			new mxPoint(Math.min(w, dx + base), h - size), new mxPoint(dx2, h),
			new mxPoint(Math.max(0, dx), h - size), new mxPoint(0, h - size), new mxPoint(0, 0)];
		var rot = (direction == mxConstants.DIRECTION_NORTH) ? 270 :
			((direction == mxConstants.DIRECTION_WEST) ? 180 :
			((direction == mxConstants.DIRECTION_SOUTH) ? 90 : 0));
		var cos = Math.cos(mxUtils.toRadians(rot));
		var sin = Math.sin(mxUtils.toRadians(rot));
		var center = new mxPoint(bounds.getCenterX(), bounds.getCenterY());

		for (var i = 0; i < pts.length; i++)
		{
			pts[i] = mxUtils.getRotatedPoint(new mxPoint(center.x + pts[i].x - w / 2,
				center.y + pts[i].y - h / 2), cos, sin, center);
		}

		return pts;
	};

	// Callout Perimeter
	mxPerimeter.CalloutPerimeter = function (bounds, vertex, next, orthogonal)
	{
		var outline = bounds;
		var s = vertex.view.scale;
		var size = Math.max(0, Math.min(bounds.height, parseFloat(mxUtils.getValue(vertex.style, 'size',
			CalloutShape.prototype.size)) * s));

		// Routes are kept in model units in model coordinates, so the margin,
		// which getDirectedBounds rounds, is rounded in model units instead
		// of screen pixels to not depend on the scale of the validation
		if (vertex.view.modelCoordinates)
		{
			var b = mxUtils.getDirectedBounds(new mxRectangle(0, 0, mxUtils.unscale(bounds.width, s),
				mxUtils.unscale(bounds.height, s)), new mxRectangle(0, 0, 0, mxUtils.unscale(size, s)),
				vertex.style);
			bounds = new mxRectangle(bounds.x + b.x * s, bounds.y + b.y * s, b.width * s, b.height * s);
		}
		else
		{
			bounds = mxUtils.getDirectedBounds(bounds, new mxRectangle(0, 0, 0, size), vertex.style);
		}

		var pt = mxPerimeter.RectanglePerimeter(bounds, vertex, next, orthogonal);

		// Orthogonal ends that are not horizontal or vertical on the body (eg.
		// level with the pointer) or that end in the base of the pointer use the
		// outline with the pointer. Other ends keep the point on the body. Callouts
		// whose body getDirectedBounds moves for a flip are not changed, as the next
		// point is already flipped (see mxGraphView.getPerimeterPoint).
		var direction = mxUtils.getValue(vertex.style, mxConstants.STYLE_DIRECTION, mxConstants.DIRECTION_EAST);
		var flipped = mxUtils.getValue(vertex.style, (direction == mxConstants.DIRECTION_NORTH ||
			direction == mxConstants.DIRECTION_SOUTH) ? mxConstants.STYLE_FLIPH : mxConstants.STYLE_FLIPV, 0) == 1;

		if (orthogonal && pt != null && !flipped)
		{
			var p = getOutlinePerimeterPoint(outline, getCalloutOutline(vertex, outline), next, orthogonal);

			if (p != null && Math.min(Math.abs(p.x - next.x), Math.abs(p.y - next.y)) < 0.01 &&
				Math.max(Math.abs(p.x - pt.x), Math.abs(p.y - pt.y)) > 0.5)
			{
				pt = p;
			}
		}

		return pt;
	};
	
	mxStyleRegistry.putValue('calloutPerimeter', mxPerimeter.CalloutPerimeter);
	
	/**
	 * Returns the point where an edge to the given next point leaves the given
	 * outline in the given bounds. For orthogonal edges, the point is on the
	 * vertical or horizontal line through the next point. If that line does not
	 * reach the outline between the center and the next point (eg. beside the
	 * slanted side of a parallelogram), the point of the outline on the line
	 * that is nearest to the next point is used, and if the line misses the
	 * outline, the point towards the center (the center was used before, which
	 * started the edge inside the shape). The optional range is the extent in
	 * which the vertical and horizontal lines are used (default is the bounds).
	 */
	function getOutlinePerimeterPoint(bounds, points, next, orthogonal, range)
	{
		range = (range != null) ? range : bounds;
		var x = range.x;
		var y = range.y;
		var w = range.width;
		var h = range.height;
		var center = new mxPoint(bounds.getCenterX(), bounds.getCenterY());
		var result = null;

		if (orthogonal)
		{
			var p1 = center.clone();

			if (next.x < x || next.x > x + w)
			{
				p1.y = next.y;
				result = mxUtils.getPerimeterPoint(points, p1, next);

				if (result == null)
				{
					p1.x = (next.x > p1.x) ? x - 1 : x + w + 1;
					result = mxUtils.getPerimeterPoint(points, p1, next);
				}
			}
			else
			{
				p1.x = next.x;
				result = mxUtils.getPerimeterPoint(points, p1, next);

				if (result == null && (next.y < y || next.y > y + h))
				{
					p1.y = (next.y > p1.y) ? y - 1 : y + h + 1;
					result = mxUtils.getPerimeterPoint(points, p1, next);
				}
			}
		}

		return (result != null) ? result : mxUtils.getPerimeterPoint(points, center, next);
	};

	// Parallelogram Perimeter
	mxPerimeter.ParallelogramPerimeter = function (bounds, vertex, next, orthogonal)
	{
		var fixed = mxUtils.getValue(vertex.style, 'fixedSize', '0') != '0';
		var size = (fixed) ? ParallelogramShape.prototype.fixedSize : ParallelogramShape.prototype.size;
		
		if (vertex != null)
		{
			size = mxUtils.getValue(vertex.style, 'size', size);
		}
		
		if (fixed)
		{
			size *= vertex.view.scale;
		}
		
		var x = bounds.x;
		var y = bounds.y;
		var w = bounds.width;
		var h = bounds.height;

		var direction = (vertex != null) ? mxUtils.getValue(
			vertex.style, mxConstants.STYLE_DIRECTION,
			mxConstants.DIRECTION_EAST) : mxConstants.DIRECTION_EAST;
		var vertical = direction == mxConstants.DIRECTION_NORTH ||
			direction == mxConstants.DIRECTION_SOUTH;
		var points;
		
		if (vertical)
		{
			var dy = (fixed) ? Math.max(0, Math.min(h, size)) : h * Math.max(0, Math.min(1, size));
			points = [new mxPoint(x, y), new mxPoint(x + w, y + dy),
						new mxPoint(x + w, y + h), new mxPoint(x, y + h - dy), new mxPoint(x, y)];
		}
		else
		{
			var dx = (fixed) ? Math.max(0, Math.min(w * 0.5, size)) : w * Math.max(0, Math.min(1, size));
			points = [new mxPoint(x + dx, y), new mxPoint(x + w, y),
							new mxPoint(x + w - dx, y + h), new mxPoint(x, y + h), new mxPoint(x + dx, y)];
		}	
		
		return getOutlinePerimeterPoint(bounds, points, next, orthogonal);
	};
	
	mxStyleRegistry.putValue('parallelogramPerimeter', mxPerimeter.ParallelogramPerimeter);
	
	// Trapezoid Perimeter
	mxPerimeter.TrapezoidPerimeter = function (bounds, vertex, next, orthogonal)
	{
		var fixed = mxUtils.getValue(vertex.style, 'fixedSize', '0') != '0';
		var size = (fixed) ? TrapezoidShape.prototype.fixedSize : TrapezoidShape.prototype.size;
		
		if (vertex != null)
		{
			size = mxUtils.getValue(vertex.style, 'size', size);
		}
		
		if (fixed)
		{
			size *= vertex.view.scale;
		}
		
		var x = bounds.x;
		var y = bounds.y;
		var w = bounds.width;
		var h = bounds.height;

		var direction = (vertex != null) ? mxUtils.getValue(
				vertex.style, mxConstants.STYLE_DIRECTION,
				mxConstants.DIRECTION_EAST) : mxConstants.DIRECTION_EAST;
		var points = [];
		
		if (direction == mxConstants.DIRECTION_EAST)
		{
			var dx = (fixed) ? Math.max(0, Math.min(w * 0.5, size)) : w * Math.max(0, Math.min(1, size));
			points = [new mxPoint(x + dx, y), new mxPoint(x + w - dx, y),
						new mxPoint(x + w, y + h), new mxPoint(x, y + h), new mxPoint(x + dx, y)];
		}
		else if (direction == mxConstants.DIRECTION_WEST)
		{
			var dx = (fixed) ? Math.max(0, Math.min(w, size)) : w * Math.max(0, Math.min(1, size));
			points = [new mxPoint(x, y), new mxPoint(x + w, y),
						new mxPoint(x + w - dx, y + h), new mxPoint(x + dx, y + h), new mxPoint(x, y)];
		}
		else if (direction == mxConstants.DIRECTION_NORTH)
		{
			var dy = (fixed) ? Math.max(0, Math.min(h, size)) : h * Math.max(0, Math.min(1, size));
			points = [new mxPoint(x, y + dy), new mxPoint(x + w, y),
						new mxPoint(x + w, y + h), new mxPoint(x, y + h - dy), new mxPoint(x, y + dy)];
		}
		else
		{
			var dy = (fixed) ? Math.max(0, Math.min(h, size)) : h * Math.max(0, Math.min(1, size));
			points = [new mxPoint(x, y), new mxPoint(x + w, y + dy),
						new mxPoint(x + w, y + h - dy), new mxPoint(x, y + h), new mxPoint(x, y)];
		}		

		return getOutlinePerimeterPoint(bounds, points, next, orthogonal);
	};
	
	mxStyleRegistry.putValue('trapezoidPerimeter', mxPerimeter.TrapezoidPerimeter);
	
	// Step Perimeter
	mxPerimeter.StepPerimeter = function (bounds, vertex, next, orthogonal)
	{
		var fixed = mxUtils.getValue(vertex.style, 'fixedSize', '0') != '0';
		var size = (fixed) ? StepShape.prototype.fixedSize : StepShape.prototype.size;
		
		if (vertex != null)
		{
			size = mxUtils.getValue(vertex.style, 'size', size);
		}
		
		if (fixed)
		{
			size *= vertex.view.scale;
		}
		
		var x = bounds.x;
		var y = bounds.y;
		var w = bounds.width;
		var h = bounds.height;

		var cx = bounds.getCenterX();
		var cy = bounds.getCenterY();
		
		var direction = (vertex != null) ? mxUtils.getValue(
				vertex.style, mxConstants.STYLE_DIRECTION,
				mxConstants.DIRECTION_EAST) : mxConstants.DIRECTION_EAST;
		var points;
		
		if (direction == mxConstants.DIRECTION_EAST)
		{
			var dx = (fixed) ? Math.max(0, Math.min(w, size)) : w * Math.max(0, Math.min(1, size));
			points = [new mxPoint(x, y), new mxPoint(x + w - dx, y), new mxPoint(x + w, cy),
							new mxPoint(x + w - dx, y + h), new mxPoint(x, y + h),
							new mxPoint(x + dx, cy), new mxPoint(x, y)];
		}
		else if (direction == mxConstants.DIRECTION_WEST)
		{
			var dx = (fixed) ? Math.max(0, Math.min(w, size)) : w * Math.max(0, Math.min(1, size));
			points = [new mxPoint(x + dx, y), new mxPoint(x + w, y), new mxPoint(x + w - dx, cy),
							new mxPoint(x + w, y + h), new mxPoint(x + dx, y + h),
							new mxPoint(x, cy), new mxPoint(x + dx, y)];
		}
		else if (direction == mxConstants.DIRECTION_NORTH)
		{
			var dy = (fixed) ? Math.max(0, Math.min(h, size)) : h * Math.max(0, Math.min(1, size));
			points = [new mxPoint(x, y + dy), new mxPoint(cx, y), new mxPoint(x + w, y + dy),
							new mxPoint(x + w, y + h), new mxPoint(cx, y + h - dy),
							new mxPoint(x, y + h), new mxPoint(x, y + dy)];
		}
		else
		{
			var dy = (fixed) ? Math.max(0, Math.min(h, size)) : h * Math.max(0, Math.min(1, size));
			points = [new mxPoint(x, y), new mxPoint(cx, y + dy), new mxPoint(x + w, y),
							new mxPoint(x + w, y + h - dy), new mxPoint(cx, y + h),
							new mxPoint(x, y + h - dy), new mxPoint(x, y)];
		}		
		
		return getOutlinePerimeterPoint(bounds, points, next, orthogonal);
	};
	
	mxStyleRegistry.putValue('stepPerimeter', mxPerimeter.StepPerimeter);
	
	// Hexagon Perimeter 2 (keep existing one)
	mxPerimeter.HexagonPerimeter2 = function (bounds, vertex, next, orthogonal)
	{
		var fixed = mxUtils.getValue(vertex.style, 'fixedSize', '0') != '0';
		var size = (fixed) ? HexagonShape.prototype.fixedSize : HexagonShape.prototype.size;
		
		if (vertex != null)
		{
			size = mxUtils.getValue(vertex.style, 'size', size);
		}
		
		if (fixed)
		{
			size *= vertex.view.scale;
		}
		
		var x = bounds.x;
		var y = bounds.y;
		var w = bounds.width;
		var h = bounds.height;

		var cx = bounds.getCenterX();
		var cy = bounds.getCenterY();
		
		var direction = (vertex != null) ? mxUtils.getValue(
			vertex.style, mxConstants.STYLE_DIRECTION,
			mxConstants.DIRECTION_EAST) : mxConstants.DIRECTION_EAST;
		var vertical = direction == mxConstants.DIRECTION_NORTH ||
			direction == mxConstants.DIRECTION_SOUTH;
		var points;
		
		if (vertical)
		{
			var dy = (fixed) ? Math.max(0, Math.min(h, size)) : h * Math.max(0, Math.min(1, size));
			points = [new mxPoint(cx, y), new mxPoint(x + w, y + dy), new mxPoint(x + w, y + h - dy),
							new mxPoint(cx, y + h), new mxPoint(x, y + h - dy),
							new mxPoint(x, y + dy), new mxPoint(cx, y)];
		}
		else
		{
			var dx = (fixed) ? Math.max(0, Math.min(w, size)) : w * Math.max(0, Math.min(1, size));
			points = [new mxPoint(x + dx, y), new mxPoint(x + w - dx, y), new mxPoint(x + w, cy),
						new mxPoint(x + w - dx, y + h), new mxPoint(x + dx, y + h),
						new mxPoint(x, cy), new mxPoint(x + dx, y)];
		}		

		return getOutlinePerimeterPoint(bounds, points, next, orthogonal);
	};
	
	mxStyleRegistry.putValue('hexagonPerimeter2', mxPerimeter.HexagonPerimeter2);

	// Cloud Perimeter
	mxPerimeter.CloudPerimeter = function (bounds, vertex, next, orthogonal)
	{
		// Ends on the outline as painted (perimeter=cloudPerimeter), as the ellipse
		// of ellipse;shape=cloud is far from the bumps of the cloud near its bounds.
		// The orthogonal ranges are the extent of the bumps (see getChannelBounds).
		var points = (vertex != null && vertex.shape != null &&
			vertex.view.graph.getRoundedPolygonOutline != null) ?
			vertex.view.graph.getRoundedPolygonOutline(vertex, bounds) : null;
		var pt = (points != null) ? getOutlinePerimeterPoint(bounds, points, next, orthogonal,
			vertex.view.graph.getOutlineBounds(points)) : null;

		return (pt != null) ? pt : mxPerimeter.EllipsePerimeter.apply(this, arguments);
	};

	mxStyleRegistry.putValue('cloudPerimeter', mxPerimeter.CloudPerimeter);

	// Outline Perimeter
	mxPerimeter.OutlinePerimeter = function (bounds, vertex, next, orthogonal)
	{
		// Ends on the convex hull of what the shape paints (perimeter=outlinePerimeter,
		// see Graph.getPerimeterOutline), or on the bounds if it paints nothing
		var pts = (vertex != null && vertex.view.graph.getPerimeterOutline != null) ?
			vertex.view.graph.getPerimeterOutline(vertex, bounds) : null;
		var pt = null;

		if (pts != null)
		{
			var c = new mxPoint(bounds.getCenterX(), bounds.getCenterY());
			var b = vertex.view.graph.getOutlineBounds(pts);

			if (orthogonal)
			{
				// Uses the extent of the outline as it may not reach the bounds
				// (see getChannelBounds), and the axis from beyond the far side
				// of the outline as the centre may not be inside it on the axis
				var p1 = null;

				if (next.x < b.x || next.x > b.x + b.width)
				{
					p1 = new mxPoint((next.x < c.x) ? b.x + b.width + 1 : b.x - 1, next.y);
				}
				else
				{
					p1 = new mxPoint(next.x, (next.y < c.y) ? b.y + b.height + 1 : b.y - 1);
				}

				pt = mxUtils.getPerimeterPoint(pts, p1, next);
			}

			// Probes with a point on the ray from the centre beyond the outline,
			// which may reach far beyond the bounds (eg. the tail of a callout),
			// as the next point may be on or inside the outline
			var dx = next.x - c.x;
			var dy = next.y - c.y;
			var d = Math.sqrt(dx * dx + dy * dy);

			if (pt == null && d > 0)
			{
				var f = Math.max(2 * (bounds.width + bounds.height),
					Math.max(Math.abs(b.x - c.x), Math.abs(b.x + b.width - c.x)) +
					Math.max(Math.abs(b.y - c.y), Math.abs(b.y + b.height - c.y)) + 1) / d;
				pt = mxUtils.getPerimeterPoint(pts, c, new mxPoint(c.x + dx * f, c.y + dy * f));
			}
		}

		return (pt != null) ? pt : mxPerimeter.RectanglePerimeter.apply(this, arguments);
	};

	mxStyleRegistry.putValue('outlinePerimeter', mxPerimeter.OutlinePerimeter);

	// Provided Interface Shape (aka Lollipop)
	function LollipopShape()
	{
		mxShape.call(this);
	};

	mxUtils.extend(LollipopShape, mxShape);

	LollipopShape.prototype.size = 10;

	LollipopShape.prototype.paintBackground = function(c, x, y, w, h)
	{
		var sz = parseFloat(mxUtils.getValue(this.style, 'size', this.size));
		c.translate(x, y);
		
		c.ellipse((w - sz) / 2, 0, sz, sz);
		c.fillAndStroke();

		c.begin();
		c.moveTo(w / 2, sz);
		c.lineTo(w / 2, h);
		c.end();
		c.stroke();
	};

	mxCellRenderer.registerShape('lollipop', LollipopShape);

	// Required Interface Shape
	function RequiresShape()
	{
		mxShape.call(this);
	};

	mxUtils.extend(RequiresShape, mxShape);

	RequiresShape.prototype.size = 10;

	RequiresShape.prototype.inset = 2;

	RequiresShape.prototype.paintBackground = function(c, x, y, w, h)
	{
		var sz = parseFloat(mxUtils.getValue(this.style, 'size', this.size));
		var inset = parseFloat(mxUtils.getValue(this.style, 'inset', this.inset)) + this.strokewidth;
		c.translate(x, y);

		c.begin();
		c.moveTo(w / 2, sz + inset);
		c.lineTo(w / 2, h);
		c.end();
		c.stroke();
		
		c.begin();
		c.moveTo((w - sz) / 2 - inset, sz / 2);
		c.quadTo((w - sz) / 2 - inset, sz + inset, w / 2, sz + inset);
		c.quadTo((w + sz) / 2 + inset, sz + inset, (w + sz) / 2 + inset, sz / 2);
		c.end();
		c.stroke();
	};

	mxCellRenderer.registerShape('requires', RequiresShape);

	// Required Interface Shape
	function RequiredInterfaceShape()
	{
		mxShape.call(this);
	};

	mxUtils.extend(RequiredInterfaceShape, mxShape);
	
	RequiredInterfaceShape.prototype.paintBackground = function(c, x, y, w, h)
	{
		c.translate(x, y);

		c.begin();
		c.moveTo(0, 0);
		c.quadTo(w, 0, w, h / 2);
		c.quadTo(w, h, 0, h);
		c.end();
		c.stroke();
	};

	mxCellRenderer.registerShape('requiredInterface', RequiredInterfaceShape);

	// Provided and Required Interface Shape
	function ProvidedRequiredInterfaceShape()
	{
		mxShape.call(this);
	};

	mxUtils.extend(ProvidedRequiredInterfaceShape, mxShape);

	ProvidedRequiredInterfaceShape.prototype.inset = 2;

	ProvidedRequiredInterfaceShape.prototype.paintBackground = function(c, x, y, w, h)
	{
		var inset = parseFloat(mxUtils.getValue(this.style, 'inset', this.inset)) + this.strokewidth;
		c.translate(x, y);

		c.ellipse(0, inset, w - 2 * inset, h - 2 * inset);
		c.fillAndStroke();
		
		c.begin();
		c.moveTo(w / 2, 0);
		c.quadTo(w, 0, w, h / 2);
		c.quadTo(w, h, w / 2, h);
		c.end();
		c.stroke();
	};

	mxCellRenderer.registerShape('providedRequiredInterface', ProvidedRequiredInterfaceShape);
		
	// Module shape
	function ModuleShape()
	{
		mxCylinder.call(this);
	};

	mxUtils.extend(ModuleShape, mxCylinder);

	ModuleShape.prototype.jettyWidth = 20;

	ModuleShape.prototype.jettyHeight = 10;

	ModuleShape.prototype.redrawPath = function(path, x, y, w, h, isForeground)
	{
		var dx = parseFloat(mxUtils.getValue(this.style, 'jettyWidth', this.jettyWidth));
		var dy = parseFloat(mxUtils.getValue(this.style, 'jettyHeight', this.jettyHeight));
		var x0 = dx / 2;
		var x1 = x0 + dx / 2;
		var y0 = Math.min(dy, h - dy);
		var y1 = Math.min(y0 + 2 * dy, h - dy);

		if (isForeground)
		{
			path.moveTo(x0, y0);
			path.lineTo(x1, y0);
			path.lineTo(x1, y0 + dy);
			path.lineTo(x0, y0 + dy);
			path.moveTo(x0, y1);
			path.lineTo(x1, y1);
			path.lineTo(x1, y1 + dy);
			path.lineTo(x0, y1 + dy);
			path.end();
		}
		else
		{
			path.moveTo(x0, 0);
			path.lineTo(w, 0);
			path.lineTo(w, h);
			path.lineTo(x0, h);
			path.lineTo(x0, y1 + dy);
			path.lineTo(0, y1 + dy);
			path.lineTo(0, y1);
			path.lineTo(x0, y1);
			path.lineTo(x0, y0 + dy);
			path.lineTo(0, y0 + dy);
			path.lineTo(0, y0);
			path.lineTo(x0, y0);
			path.close();
			path.end();
		}
	};

	mxCellRenderer.registerShape('module', ModuleShape);
	
	// Component shape
	function ComponentShape()
	{
		mxCylinder.call(this);
	};

	mxUtils.extend(ComponentShape, mxCylinder);

	ComponentShape.prototype.jettyWidth = 32;

	ComponentShape.prototype.jettyHeight = 12;

	ComponentShape.prototype.redrawPath = function(path, x, y, w, h, isForeground)
	{
		var dx = parseFloat(mxUtils.getValue(this.style, 'jettyWidth', this.jettyWidth));
		var dy = parseFloat(mxUtils.getValue(this.style, 'jettyHeight', this.jettyHeight));
		var x0 = dx / 2;
		var x1 = x0 + dx / 2;
		var y0 = 0.3 * h - dy / 2;
		var y1 = 0.7 * h - dy / 2;

		if (isForeground)
		{
			path.moveTo(x0, y0);
			path.lineTo(x1, y0);
			path.lineTo(x1, y0 + dy);
			path.lineTo(x0, y0 + dy);
			path.moveTo(x0, y1);
			path.lineTo(x1, y1);
			path.lineTo(x1, y1 + dy);
			path.lineTo(x0, y1 + dy);
			path.end();
		}
		else
		{
			path.moveTo(x0, 0);
			path.lineTo(w, 0);
			path.lineTo(w, h);
			path.lineTo(x0, h);
			path.lineTo(x0, y1 + dy);
			path.lineTo(0, y1 + dy);
			path.lineTo(0, y1);
			path.lineTo(x0, y1);
			path.lineTo(x0, y0 + dy);
			path.lineTo(0, y0 + dy);
			path.lineTo(0, y0);
			path.lineTo(x0, y0);
			path.close();
			path.end();
		}
	};

	mxCellRenderer.registerShape('component', ComponentShape);
	
	// Associative entity derived from rectangle shape
	function AssociativeEntity()
	{
		mxRectangleShape.call(this);
	};

	mxUtils.extend(AssociativeEntity, mxRectangleShape);

	AssociativeEntity.prototype.paintForeground = function(c, x, y, w, h)
	{
		var hw = w / 2;
		var hh = h / 2;
		
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
		c.begin();
		this.addPoints(c, [new mxPoint(x + hw, y), new mxPoint(x + w, y + hh), new mxPoint(x + hw, y + h),
		     new mxPoint(x, y + hh)], this.isRounded, arcSize, true);
		c.stroke();

		mxRectangleShape.prototype.paintForeground.apply(this, arguments);
	};

	mxCellRenderer.registerShape('associativeEntity', AssociativeEntity);

	// State Shapes derives from double ellipse
	function StateShape()
	{
		mxDoubleEllipse.call(this);
	};

	mxUtils.extend(StateShape, mxDoubleEllipse);

	StateShape.prototype.outerStroke = true;

	StateShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		var inset = Math.min(4, Math.min(w / 5, h / 5));
		
		if (w > 0 && h > 0)
		{
			c.ellipse(x + inset, y + inset, w - 2 * inset, h - 2 * inset);
			c.fillAndStroke();
		}
		
		c.setShadow(false);

		if (this.outerStroke)
		{
			c.ellipse(x, y, w, h);
			c.stroke();			
		}
	};

	mxCellRenderer.registerShape('endState', StateShape);

	function StartStateShape()
	{
		StateShape.call(this);
	};

	mxUtils.extend(StartStateShape, StateShape);

	StartStateShape.prototype.outerStroke = false;
	
	mxCellRenderer.registerShape('startState', StartStateShape);

	// Link shape
	function LinkShape()
	{
		mxArrowConnector.call(this);
		this.spacing = 0;
	};

	mxUtils.extend(LinkShape, mxArrowConnector);

	LinkShape.prototype.defaultWidth = 4;
	
	LinkShape.prototype.isOpenEnded = function()
	{
		return true;
	};

	LinkShape.prototype.getEdgeWidth = function()
	{
		return mxUtils.getNumber(this.style, 'width', this.defaultWidth) + Math.max(0, this.strokewidth - 1);
	};
	
	LinkShape.prototype.isArrowRounded = function()
	{
		return this.isRounded;
	};

	// Registers the link shape
	mxCellRenderer.registerShape('link', LinkShape);
	
	// Generic arrow
	function FlexArrowShape()
	{
		mxArrowConnector.call(this);
		this.spacing = 0;
	};

	mxUtils.extend(FlexArrowShape, mxArrowConnector);

	FlexArrowShape.prototype.defaultWidth = 10;

	FlexArrowShape.prototype.defaultArrowWidth = 20;

	FlexArrowShape.prototype.getStartArrowWidth = function()
	{
		return this.getEdgeWidth() + mxUtils.getNumber(this.style, 'startWidth', this.defaultArrowWidth);
	};

	FlexArrowShape.prototype.getEndArrowWidth = function()
	{
		return this.getEdgeWidth() + mxUtils.getNumber(this.style, 'endWidth', this.defaultArrowWidth);;
	};

	FlexArrowShape.prototype.getEdgeWidth = function()
	{
		return mxUtils.getNumber(this.style, 'width', this.defaultWidth) + Math.max(0, this.strokewidth - 1);
	};
	
	// Registers the link shape
	mxCellRenderer.registerShape('flexArrow', FlexArrowShape);
	
	// Manual Input shape
	function ManualInputShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(ManualInputShape, mxActor);

	ManualInputShape.prototype.size = 30;

	ManualInputShape.prototype.isRoundable = function()
	{
		return true;
	};

	ManualInputShape.prototype.getLabelMargins = function(rect)
	{
		if (mxUtils.getValue(this.style, 'boundedLbl', false))
		{
			var s = parseFloat(mxUtils.getValue(this.style, 'size', this.size)) * this.scale;
			
			return new mxRectangle(0, s, 0, 0);
		}
		
		return null;
	};

	ManualInputShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var s = Math.min(h, parseFloat(mxUtils.getValue(this.style, 'size', this.size)));
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
		this.addPoints(c, [new mxPoint(0, h), new mxPoint(0, s), new mxPoint(w, 0), new mxPoint(w, h)],
				this.isRounded, arcSize, true);
		c.end();
	};

	mxCellRenderer.registerShape('manualInput', ManualInputShape);

	// Internal storage
	function InternalStorageShape()
	{
		mxRectangleShape.call(this);
	};

	mxUtils.extend(InternalStorageShape, mxRectangleShape);

	InternalStorageShape.prototype.dx = 20;

	InternalStorageShape.prototype.dy = 20;

	InternalStorageShape.prototype.isHtmlAllowed = function()
	{
		return false;
	};

	InternalStorageShape.prototype.paintForeground = function(c, x, y, w, h)
	{
		mxRectangleShape.prototype.paintForeground.apply(this, arguments);
		var inset = 0;
		
		if (this.isRounded)
		{
			var f = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE,
				mxConstants.RECTANGLE_ROUNDING_FACTOR * 100) / 100;
			inset = Math.max(inset, Math.min(w * f, h * f));
		}
		
		var dx = Math.max(inset, Math.min(w, parseFloat(mxUtils.getValue(this.style, 'dx', this.dx))));
		var dy = Math.max(inset, Math.min(h, parseFloat(mxUtils.getValue(this.style, 'dy', this.dy))));
		
		c.begin();
		c.moveTo(x, y + dy);
		c.lineTo(x + w, y + dy);
		c.end();
		c.stroke();
		
		c.begin();
		c.moveTo(x + dx, y);
		c.lineTo(x + dx, y + h);
		c.end();
		c.stroke();
	};

	mxCellRenderer.registerShape('internalStorage', InternalStorageShape);

	// Internal storage
	function CornerShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(CornerShape, mxActor);

	CornerShape.prototype.dx = 20;

	CornerShape.prototype.dy = 20;
	
	CornerShape.prototype.isRoundable = function()
	{
		return true;
	};
	
	// Corner
	CornerShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var dx = Math.max(0, Math.min(w, parseFloat(mxUtils.getValue(this.style, 'dx', this.dx))));
		var dy = Math.max(0, Math.min(h, parseFloat(mxUtils.getValue(this.style, 'dy', this.dy))));
		
		var s = Math.min(w / 2, Math.min(h, parseFloat(mxUtils.getValue(this.style, 'size', this.size))));
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
		this.addPoints(c, [new mxPoint(0, 0), new mxPoint(w, 0), new mxPoint(w, dy), new mxPoint(dx, dy),
		                   new mxPoint(dx, h), new mxPoint(0, h)], this.isRounded, arcSize, true);
		c.end();
	};

	mxCellRenderer.registerShape('corner', CornerShape);

	// Crossbar shape
	function CrossbarShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(CrossbarShape, mxActor);
	
	CrossbarShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		c.moveTo(0, 0);
		c.lineTo(0, h);
		c.end();
		
		c.moveTo(w, 0);
		c.lineTo(w, h);
		c.end();
		
		c.moveTo(0, h / 2);
		c.lineTo(w, h / 2);
		c.end();
	};

	mxCellRenderer.registerShape('crossbar', CrossbarShape);

	// Internal storage
	function TeeShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(TeeShape, mxActor);

	TeeShape.prototype.dx = 20;

	TeeShape.prototype.dy = 20;
	
	TeeShape.prototype.isRoundable = function()
	{
		return true;
	};
	
	// Corner
	TeeShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var dx = Math.max(0, Math.min(w, parseFloat(mxUtils.getValue(this.style, 'dx', this.dx))));
		var dy = Math.max(0, Math.min(h, parseFloat(mxUtils.getValue(this.style, 'dy', this.dy))));
		var w2 = Math.abs(w - dx) / 2;
		
		var s = Math.min(w / 2, Math.min(h, parseFloat(mxUtils.getValue(this.style, 'size', this.size))));
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
		this.addPoints(c, [new mxPoint(0, 0), new mxPoint(w, 0), new mxPoint(w, dy), new mxPoint((w + dx) / 2, dy),
		                   new mxPoint((w + dx) / 2, h), new mxPoint((w - dx) / 2, h), new mxPoint((w - dx) / 2, dy),
		                   new mxPoint(0, dy)], this.isRounded, arcSize, true);
		c.end();
	};

	mxCellRenderer.registerShape('tee', TeeShape);

	// Arrow
	function SingleArrowShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(SingleArrowShape, mxActor);

	SingleArrowShape.prototype.arrowWidth = 0.3;

	SingleArrowShape.prototype.arrowSize = 0.2;

	SingleArrowShape.prototype.isRoundable = function()
	{
		return true;
	};
	
	SingleArrowShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var aw = h * Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'arrowWidth', this.arrowWidth))));
		var as = w * Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'arrowSize', this.arrowSize))));
		var at = (h - aw) / 2;
		var ab = at + aw;
		
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
		this.addPoints(c, [new mxPoint(0, at), new mxPoint(w - as, at), new mxPoint(w - as, 0), new mxPoint(w, h / 2),
		                   new mxPoint(w - as, h), new mxPoint(w - as, ab), new mxPoint(0, ab)],
		                   this.isRounded, arcSize, true);
		c.end();
	};

	mxCellRenderer.registerShape('singleArrow', SingleArrowShape);

	// Arrow
	function DoubleArrowShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(DoubleArrowShape, mxActor);

	DoubleArrowShape.prototype.isRoundable = function()
	{
		return true;
	};
	
	DoubleArrowShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var aw = h * Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'arrowWidth', SingleArrowShape.prototype.arrowWidth))));
		var as = w * Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'arrowSize', SingleArrowShape.prototype.arrowSize))));
		var at = (h - aw) / 2;
		var ab = at + aw;
		
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
		this.addPoints(c, [new mxPoint(0, h / 2), new mxPoint(as, 0), new mxPoint(as, at), new mxPoint(w - as, at),
		                   new mxPoint(w - as, 0), new mxPoint(w, h / 2), new mxPoint(w - as, h),
		                   new mxPoint(w - as, ab), new mxPoint(as, ab), new mxPoint(as, h)],
		                   this.isRounded, arcSize, true);
		c.end();
	};

	mxCellRenderer.registerShape('doubleArrow', DoubleArrowShape);

	// Data storage
	function DataStorageShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(DataStorageShape, mxActor);

	DataStorageShape.prototype.size = 0.1;

	DataStorageShape.prototype.fixedSize = 20;

	DataStorageShape.prototype.isRoundable = function()
	{
		return true;
	};

	DataStorageShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var fixed = mxUtils.getValue(this.style, 'fixedSize', '0') != '0';
		var s = (fixed) ? Math.max(0, Math.min(w, parseFloat(mxUtils.getValue(this.style, 'size', this.fixedSize)))) :
			w * Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'size', this.size))));
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;

		addCurvedPath(c, s, 0, [[w, 0], [w - s * 2, h / 2, w, h], [s, h],
			[s - s * 2, h / 2, s, 0]], this.isRounded, arcSize);
		c.end();
	};

	mxCellRenderer.registerShape('dataStorage', DataStorageShape);

	// Or
	function OrShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(OrShape, mxActor);

	OrShape.prototype.isRoundable = function()
	{
		return true;
	};

	OrShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;

		addCurvedPath(c, 0, 0, [[w, 0, w, h / 2], [w, h, 0, h]],
			this.isRounded, arcSize);
		c.end();
	};

	mxCellRenderer.registerShape('or', OrShape);

	// Xor
	function XorShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(XorShape, mxActor);

	XorShape.prototype.isRoundable = function()
	{
		return true;
	};

	XorShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;

		addCurvedPath(c, 0, 0, [[w, 0, w, h / 2], [w, h, 0, h],
			[w / 2, h / 2, 0, 0]], this.isRounded, arcSize);
		c.end();
	};

	mxCellRenderer.registerShape('xor', XorShape);

	// Loop limit
	function LoopLimitShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(LoopLimitShape, mxActor);

	LoopLimitShape.prototype.size = 20;

	LoopLimitShape.prototype.isRoundable = function()
	{
		return true;
	};

	LoopLimitShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var s = Math.min(w / 2, Math.min(h, parseFloat(mxUtils.getValue(this.style, 'size', this.size))));
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
		this.addPoints(c, [new mxPoint(s, 0), new mxPoint(w - s, 0), new mxPoint(w, s * 0.8), new mxPoint(w, h),
		                   new mxPoint(0, h), new mxPoint(0, s * 0.8)], this.isRounded, arcSize, true);
		c.end();
	};

	mxCellRenderer.registerShape('loopLimit', LoopLimitShape);

	// Off page connector
	function OffPageConnectorShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(OffPageConnectorShape, mxActor);

	OffPageConnectorShape.prototype.size = 3 / 8;

	OffPageConnectorShape.prototype.isRoundable = function()
	{
		return true;
	};
	OffPageConnectorShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var s = h * Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'size', this.size))));
		var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
		this.addPoints(c, [new mxPoint(0, 0), new mxPoint(w, 0), new mxPoint(w, h - s), new mxPoint(w / 2, h),
		                   new mxPoint(0, h - s)], this.isRounded, arcSize, true);
		c.end();
	};

	mxCellRenderer.registerShape('offPageConnector', OffPageConnectorShape);

	// Internal storage
	function TapeDataShape()
	{
		mxEllipse.call(this);
	};

	mxUtils.extend(TapeDataShape, mxEllipse);

	TapeDataShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		mxEllipse.prototype.paintVertexShape.apply(this, arguments);
		
		c.begin();
		c.moveTo(x + w / 2, y + h);
		c.lineTo(x + w, y + h);
		c.end();
		c.stroke();
	};

	mxCellRenderer.registerShape('tapeData', TapeDataShape);

	// OrEllipseShape
	function OrEllipseShape()
	{
		mxEllipse.call(this);
	};

	mxUtils.extend(OrEllipseShape, mxEllipse);

	OrEllipseShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		mxEllipse.prototype.paintVertexShape.apply(this, arguments);
		
		c.setShadow(false);
		c.begin();
		c.moveTo(x, y + h / 2);
		c.lineTo(x + w, y + h / 2);
		c.end();
		c.stroke();
		
		c.begin();
		c.moveTo(x + w / 2, y);
		c.lineTo(x + w / 2, y + h);
		c.end();
		c.stroke();
	};

	mxCellRenderer.registerShape('orEllipse', OrEllipseShape);

	// SumEllipseShape
	function SumEllipseShape()
	{
		mxEllipse.call(this);
	};

	mxUtils.extend(SumEllipseShape, mxEllipse);

	SumEllipseShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		mxEllipse.prototype.paintVertexShape.apply(this, arguments);
		var s2 = 0.145;
		
		c.setShadow(false);
		c.begin();
		c.moveTo(x + w * s2, y + h * s2);
		c.lineTo(x + w * (1 - s2), y + h * (1 - s2));
		c.end();
		c.stroke();
		
		c.begin();
		c.moveTo(x + w * (1 - s2), y + h * s2);
		c.lineTo(x + w * s2, y + h * (1 - s2));
		c.end();
		c.stroke();
	};

	mxCellRenderer.registerShape('sumEllipse', SumEllipseShape);

	// SortShape
	function SortShape()
	{
		mxRhombus.call(this);
	};

	mxUtils.extend(SortShape, mxRhombus);

	SortShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		mxRhombus.prototype.paintVertexShape.apply(this, arguments);
		
		c.setShadow(false);
		c.begin();
		c.moveTo(x, y + h / 2);
		c.lineTo(x + w, y + h / 2);
		c.end();
		c.stroke();
	};

	mxCellRenderer.registerShape('sortShape', SortShape);

	// CollateShape
	function CollateShape()
	{
		mxEllipse.call(this);
	};

	mxUtils.extend(CollateShape, mxEllipse);

	CollateShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		c.begin();
		c.moveTo(x, y);
		c.lineTo(x + w, y);
		c.lineTo(x + w / 2, y + h / 2);
		c.close();
		c.fillAndStroke();
		
		c.begin();
		c.moveTo(x, y + h);
		c.lineTo(x + w, y + h);
		c.lineTo(x + w / 2, y + h / 2);
		c.close();
		c.fillAndStroke();
	};

	CollateShape.prototype.isGlassable = function()
	{
		return false;
	};

	mxCellRenderer.registerShape('collate', CollateShape);

	// DimensionShape
	function DimensionShape()
	{
		mxEllipse.call(this);
	};

	mxUtils.extend(DimensionShape, mxEllipse);

	DimensionShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		var sw = c.state.strokeWidth / 2;
		// Arrow size
		var al = 10 + 2 * sw;
		var cy = y + h - al / 2;
		
		c.begin();
		c.moveTo(x, y);
		c.lineTo(x, y + h);
		c.moveTo(x + sw, cy);
		c.lineTo(x + sw + al, cy - al / 2);
		c.moveTo(x + sw, cy);
		c.lineTo(x + sw + al, cy + al / 2);
		c.moveTo(x + sw, cy);
		c.lineTo(x + w - sw, cy);

		// Opposite side
		c.moveTo(x + w, y);
		c.lineTo(x + w, y + h);
		c.moveTo(x + w - sw, cy);
		c.lineTo(x + w - al - sw, cy - al / 2);
		c.moveTo(x + w - sw, cy);
		c.lineTo(x + w - al - sw, cy + al / 2);
		c.end();
		c.stroke();
	};

	DimensionShape.prototype.isGlassable = function()
	{
		return false;
	};

	mxCellRenderer.registerShape('dimension', DimensionShape);

	// PartialRectangleShape
	function PartialRectangleShape()
	{
		mxEllipse.call(this);
	};

	mxUtils.extend(PartialRectangleShape, mxEllipse);

	PartialRectangleShape.prototype.drawHidden = true;

	PartialRectangleShape.prototype.isGlassable = function()
	{
		return false;
	};

	PartialRectangleShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		if (!this.outline)
		{
			c.setStrokeColor(null);
		}

		if (this.style != null)
		{
			var pointerEvents = c.pointerEvents;
			var filled = this.fill != null && this.fill != mxConstants.NONE;
			var events = mxUtils.getValue(this.style, mxConstants.STYLE_POINTER_EVENTS, '1') == '1';
			
			if (!events && !filled)
			{
				c.pointerEvents = false;
			}

			var top = mxUtils.getValue(this.style, 'top', '1') == '1';
			var left = mxUtils.getValue(this.style, 'left', '1') == '1';
			var right = mxUtils.getValue(this.style, 'right', '1') == '1';
			var bottom = mxUtils.getValue(this.style, 'bottom', '1') == '1';

			if (this.drawHidden || filled || this.outline || top || right || bottom || left)
			{
				c.rect(x, y, w, h);
				c.fill();

				c.pointerEvents = pointerEvents;
				c.setStrokeColor(this.stroke);
				c.setLineCap('square');
				c.begin();
				c.moveTo(x, y);
				
				if (this.outline || top)
				{
					c.lineTo(x + w, y);
				}
				else
				{
					c.moveTo(x + w, y);
				}
				
				if (this.outline || right)
				{
					c.lineTo(x + w, y + h);
				}
				else
				{
					c.moveTo(x + w, y + h);
				}
				
				if (this.outline || bottom)
				{
					c.lineTo(x, y + h);
				}
				else
				{
					c.moveTo(x, y + h);
				}
				
				if (this.outline || left)
				{
					c.lineTo(x, y);
				}
				
				c.end();
				c.stroke();
				c.setLineCap('flat');
			}
			else
			{
				c.setStrokeColor(this.stroke);
			}
		}

		// Repaints the table grid lines hidden by the cell fill (see
		// Graph.paintTableCellLines). No-op unless this is a filled table cell.
		if (this.state != null && !this.outline &&
			this.fill != null && this.fill != mxConstants.NONE)
		{
			var graph = this.state.view.graph;

			if (graph.paintTableCellLines != null)
			{
				graph.paintTableCellLines(c, this.state.cell, x, y, w, h,
					this.stroke, this.strokewidth);
			}
		}
	};

	mxCellRenderer.registerShape('partialRectangle', PartialRectangleShape);

	// LineEllipseShape
	function LineEllipseShape()
	{
		mxEllipse.call(this);
	};

	mxUtils.extend(LineEllipseShape, mxEllipse);

	LineEllipseShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		mxEllipse.prototype.paintVertexShape.apply(this, arguments);
		
		c.setShadow(false);
		c.begin();
		
		if (mxUtils.getValue(this.style, 'line') == 'vertical')
		{
			c.moveTo(x + w / 2, y);
			c.lineTo(x + w / 2, y + h);
		}
		else
		{
			c.moveTo(x, y + h / 2);
			c.lineTo(x + w, y + h / 2);
		}

		c.end();			
		c.stroke();
	};

	mxCellRenderer.registerShape('lineEllipse', LineEllipseShape);

	// Delay
	function DelayShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(DelayShape, mxActor);

	DelayShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var dx = Math.min(w, h / 2);
		c.moveTo(0, 0);
		c.lineTo(w - dx, 0);
		c.quadTo(w, 0, w, h / 2);
		c.quadTo(w, h, w - dx, h);
		c.lineTo(0, h);
		c.close();
		c.end();
	};

	mxCellRenderer.registerShape('delay', DelayShape);

	// Cross Shape
	function CrossShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(CrossShape, mxActor);

	CrossShape.prototype.size = 0.2;

	CrossShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var m = Math.min(h, w);
		var size = Math.max(0, Math.min(m, m * parseFloat(mxUtils.getValue(this.style, 'size', this.size))));
		var t = (h - size) / 2;
		var b = t + size;
		var l = (w - size) / 2;
		var r = l + size;
		
		c.moveTo(0, t);
		c.lineTo(l, t);
		c.lineTo(l, 0);
		c.lineTo(r, 0);
		c.lineTo(r, t);
		c.lineTo(w, t);
		c.lineTo(w, b);
		c.lineTo(r, b);
		c.lineTo(r, h);
		c.lineTo(l, h);
		c.lineTo(l, b);
		c.lineTo(0, b);
		c.close();
		c.end();
	};

	mxCellRenderer.registerShape('cross', CrossShape);

	// Display
	function DisplayShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(DisplayShape, mxActor);

	DisplayShape.prototype.size = 0.25;

	DisplayShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var dx = Math.min(w, h / 2);
		var s = Math.min(w - dx, Math.max(0, parseFloat(mxUtils.getValue(this.style, 'size', this.size))) * w);
		
		c.moveTo(0, h / 2);
		c.lineTo(s, 0);
		c.lineTo(w - dx, 0);
		c.quadTo(w, 0, w, h / 2);
		c.quadTo(w, h, w - dx, h);
		c.lineTo(s, h);
		c.close();
		c.end();
	};

	mxCellRenderer.registerShape('display', DisplayShape);

	//**********************************************************************************************************************************************************
	//Rectangle v2
	//**********************************************************************************************************************************************************
	/**
	* Extends mxShape.
	*/
	function mxShapeBasicRect2(bounds, fill, stroke, strokewidth)
	{
		mxShape.call(this);
		this.bounds = bounds;
		this.fill = fill;
		this.stroke = stroke;
		this.strokewidth = (strokewidth != null) ? strokewidth : 1;
		this.rectStyle = 'square';
		this.size = 10;
		this.absoluteCornerSize = true;
		this.indent = 2;
		this.rectOutline = 'single';
	};

	/**
	* Extends mxShape.
	*/
	mxUtils.extend(mxShapeBasicRect2, mxActor);

	mxShapeBasicRect2.prototype.cst = {RECT2 : 'mxgraph.basic.rect'};

	mxShapeBasicRect2.prototype.customProperties = [
		{name: 'rectStyle', dispName: 'Style', type: 'enum', defVal:'square',
			enumList:[
				{val:'square', dispName:'Square'},
				{val:'rounded', dispName:'Round'},
				{val:'snip', dispName:'Snip'},
				{val:'invRound', dispName:'Inv. Round'},
				{val:'fold', dispName:'Fold'}
			]},
		{name: 'size', dispName: 'Corner Size', type: 'float', defVal:10},
		{name: 'absoluteCornerSize', dispName: 'Abs. Corner Size', type: 'bool', defVal:true},
		{name: 'indent', dispName:'Indent', type:'float', defVal:2},
		{name: 'rectOutline', dispName: 'Outline', type: 'enum', defVal:'single',
			enumList:[
				{val:'single', dispName:'Single'},
				{val:'double', dispName:'Double'},
				{val:'frame', dispName:'Frame'}
			]},
		{name: 'fillColor2', dispName:'Inside Fill Color', type:'color', defVal:'none'},
		{name: 'gradientColor2', dispName:'Inside Gradient Color', type:'color', defVal:'none'},
		{name: 'gradientDirection2', dispName: 'Inside Gradient Direction', type: 'enum', defVal:'south',
			enumList:[
				{val:'south', dispName:'South'},
				{val:'west', dispName:'West'},
				{val:'north', dispName:'North'},
				{val:'east', dispName:'East'}
		]},
		{name: 'top', dispName:'Top Line', type:'bool', defVal:true},
		{name: 'right', dispName:'Right', type:'bool', defVal:true},
		{name: 'bottom', dispName:'Bottom Line', type:'bool', defVal:true},
		{name: 'left', dispName:'Left ', type:'bool', defVal:true},
		{name: 'topLeftStyle', dispName: 'Top Left Style', type: 'enum', defVal:'default',
		enumList:[
			{val:'default', dispName:'Default'},
			{val:'square', dispName:'Square'},
			{val:'rounded', dispName:'Round'},
			{val:'snip', dispName:'Snip'},
			{val:'invRound', dispName:'Inv. Round'},
			{val:'fold', dispName:'Fold'}
		]},
		{name: 'topRightStyle', dispName: 'Top Right Style', type: 'enum', defVal:'default',
			enumList:[
				{val:'default', dispName:'Default'},
				{val:'square', dispName:'Square'},
				{val:'rounded', dispName:'Round'},
				{val:'snip', dispName:'Snip'},
				{val:'invRound', dispName:'Inv. Round'},
				{val:'fold', dispName:'Fold'}
		]},
		{name: 'bottomRightStyle', dispName: 'Bottom Right Style', type: 'enum', defVal:'default',
			enumList:[
				{val:'default', dispName:'Default'},
				{val:'square', dispName:'Square'},
				{val:'rounded', dispName:'Round'},
				{val:'snip', dispName:'Snip'},
				{val:'invRound', dispName:'Inv. Round'},
				{val:'fold', dispName:'Fold'}
		]},
		{name: 'bottomLeftStyle', dispName: 'Bottom Left Style', type: 'enum', defVal:'default',
			enumList:[
				{val:'default', dispName:'Default'},
				{val:'square', dispName:'Square'},
				{val:'rounded', dispName:'Round'},
				{val:'snip', dispName:'Snip'},
				{val:'invRound', dispName:'Inv. Round'},
				{val:'fold', dispName:'Fold'}
		]},
	];

	/**
	* Function: paintVertexShape
	* 
	* Paints the vertex shape.
	*/
	mxShapeBasicRect2.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		c.translate(x, y);
		this.strictDrawShape(c, 0, 0, w, h);
	}

	//
	mxShapeBasicRect2.prototype.strictDrawShape = function(c, x, y, w, h, os)
	{
		// read styles or optionally override them externally via "os" variable
		var rectStyle =	(os && os.rectStyle) ? os.rectStyle : mxUtils.getValue(this.style, 'rectStyle', this.rectStyle);
		var absoluteCornerSize = (os && os.absoluteCornerSize) ? os.absoluteCornerSize : mxUtils.getValue(this.style, 'absoluteCornerSize', this.absoluteCornerSize);
		var size =	(os && os.size) ? os.size : Math.max(0, Math.min(w, parseFloat(mxUtils.getValue(this.style, 'size', this.size))));
		var rectOutline = (os && os.rectOutline) ? os.rectOutline : mxUtils.getValue(this.style, 'rectOutline', this.rectOutline);
		var indent = (os && os.indent) ? os.indent : Math.max(0, Math.min(w, parseFloat(mxUtils.getValue(this.style, 'indent', this.indent))));
		var dashed = (os && os.dashed) ? os.dashed : mxUtils.getValue(this.style, 'dashed', false);
		var dashPattern = (os && os.dashPattern) ? os.dashPattern : mxUtils.getValue(this.style, 'dashPattern', null);
		var relIndent = (os && os.relIndent) ? os.relIndent : Math.max(0, Math.min(50, indent));
		var top = (os && os.top) ? os.top : mxUtils.getValue(this.style, 'top', true);
		var right = (os && os.right) ? os.right : mxUtils.getValue(this.style, 'right', true);
		var bottom = (os && os.bottom) ? os.bottom : mxUtils.getValue(this.style, 'bottom', true);
		var left = (os && os.left) ? os.left : mxUtils.getValue(this.style, 'left', true);
		var topLeftStyle = (os && os.topLeftStyle) ? os.topLeftStyle : mxUtils.getValue(this.style, 'topLeftStyle', 'default');
		var topRightStyle = (os && os.topRightStyle) ? os.topRightStyle : mxUtils.getValue(this.style, 'topRightStyle', 'default');
		var bottomRightStyle = (os && os.bottomRightStyle) ? os.bottomRightStyle : mxUtils.getValue(this.style, 'bottomRightStyle', 'default');
		var bottomLeftStyle = (os && os.bottomLeftStyle) ? os.bottomLeftStyle : mxUtils.getValue(this.style, 'bottomLeftStyle', 'default');
		var fillColor = (os && os.fillColor) ? os.fillColor : mxUtils.getValue(this.style, 'fillColor', '#ffffff');
		var strokeColor = (os && os.strokeColor) ? os.strokeColor : mxUtils.getValue(this.style, 'strokeColor', '#000000');
		var strokeWidth = (os && os.strokeWidth) ? os.strokeWidth : mxUtils.getValue(this.style, 'strokeWidth', '1');
		var fillColor2 = (os && os.fillColor2) ? os.fillColor2 : mxUtils.getValue(this.style, 'fillColor2', 'none');
		var gradientColor2 = (os && os.gradientColor2) ? os.gradientColor2 : mxUtils.getValue(this.style, 'gradientColor2', 'none');
		var gdir2 = (os && os.gradientDirection2) ? os.gradientDirection2 : mxUtils.getValue(this.style, 'gradientDirection2', 'south');
		var opacity = (os && os.opacity) ? os.opacity : mxUtils.getValue(this.style, 'opacity', '100');
		
		var relSize = Math.max(0, Math.min(50, size));
		var sc = mxShapeBasicRect2.prototype;
		
		c.setDashed(dashed);
		
		if (dashPattern && dashPattern != '')
		{
			c.setDashPattern(dashPattern);
		}
		
		c.setStrokeWidth(strokeWidth);
		
		size = Math.min(h * 0.5, w * 0.5, size);
		
		if (!absoluteCornerSize)
		{
			size = relSize * Math.min(w, h) / 100;
		}
		
		size = Math.min(size, Math.min(w, h) * 0.5);
		
		if (!absoluteCornerSize)
		{
			indent = Math.min(relIndent * Math.min(w, h) / 100);
		}

		indent = Math.min(indent, Math.min(w, h) * 0.5 - size);
		
		if ((top || right || bottom || left) && rectOutline != 'frame')
		{
			
			//outline fill
			c.begin();
			if (!top)
			{
				c.moveTo(0,0);
			}
			else
			{
				sc.moveNW(c, x, y, w, h, rectStyle, topLeftStyle, size, left);
			}
			
			if (top)
			{
				sc.paintNW(c, x, y, w, h, rectStyle, topLeftStyle, size, left);
			}

			sc.paintTop(c, x, y, w, h, rectStyle, topRightStyle, size, right);
			
			if (right)
			{
				sc.paintNE(c, x, y, w, h, rectStyle, topRightStyle, size, top);
			}

			sc.paintRight(c, x, y, w, h, rectStyle, bottomRightStyle, size, bottom);
			
			if (bottom)
			{
				sc.paintSE(c, x, y, w, h, rectStyle, bottomRightStyle, size, right);
			}
			
			sc.paintBottom(c, x, y, w, h, rectStyle, bottomLeftStyle, size, left);
			
			if (left)
			{
				sc.paintSW(c, x, y, w, h, rectStyle, bottomLeftStyle, size, bottom);
			}

			sc.paintLeft(c, x, y, w, h, rectStyle, topLeftStyle, size, top);
			c.close();
			c.fill();

			c.setShadow(false);

			//inner fill
			c.setFillColor(fillColor2);
			var op1 = opacity;
			var op2 = opacity;
			
			if (fillColor2 == 'none')
			{
				op1 = 0;
			}
			
			if (gradientColor2 == 'none')
			{
				op2 = 0;
			}
			
			c.setGradient(fillColor2, gradientColor2, 0, 0, w, h, gdir2, op1, op2);
			
			c.begin();

			if (!top)
			{
				c.moveTo(indent,0);
			}
			else
			{
				sc.moveNWInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, top, left);
			}

			sc.paintLeftInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom, left);
			
			if (left && bottom)
			{
				sc.paintSWInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom);
			}

			sc.paintBottomInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, right, bottom);
			
			if (bottom && right)
			{
				sc.paintSEInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent);
			}
			
			sc.paintRightInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, top, right);
			
			if (right && top)
			{
				sc.paintNEInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent);
			}

			sc.paintTopInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, left, top);
			
			if (top && left)
			{
				sc.paintNWInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent);
			}

			c.fill();

			if (fillColor == 'none')
			{
				c.begin();
				sc.paintFolds(c, x, y, w, h, rectStyle, topLeftStyle, topRightStyle, bottomRightStyle, bottomLeftStyle, size, top, right, bottom, left);
				c.stroke();
			}
		}

		//draw all the combinations
		if (!top && !right && !bottom && left)
		{
			
			if (rectOutline != 'frame')
			{
				c.begin();
				sc.moveSW(c, x, y, w, h, rectStyle, topLeftStyle, size, bottom);
				sc.paintLeft(c, x, y, w, h, rectStyle, topLeftStyle, size, top);

				if (rectOutline == 'double')
				{
					sc.moveNWInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, top, left);
					sc.paintLeftInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom, left);
				}
				
				c.stroke();
			}
			else
			{
				c.begin();
				sc.moveSW(c, x, y, w, h, rectStyle, topLeftStyle, size, bottom);
				sc.paintLeft(c, x, y, w, h, rectStyle, topLeftStyle, size, top);
				sc.lineNWInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, top, left);
				sc.paintLeftInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom, left);
				c.close();
				c.fillAndStroke();
			}
		}
		else if (!top && !right && bottom && !left)
		{
			if (rectOutline != 'frame')
			{
				c.begin();
				sc.moveSE(c, x, y, w, h, rectStyle, bottomRightStyle, size, right);
				sc.paintBottom(c, x, y, w, h, rectStyle, bottomLeftStyle, size, left);
		
				if (rectOutline == 'double')
				{
					sc.moveSWInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, left);
					sc.paintBottomInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, right, bottom);
				}
				
				c.stroke();
			}
			else
			{
				c.begin();
				sc.moveSE(c, x, y, w, h, rectStyle, bottomRightStyle, size, right);
				sc.paintBottom(c, x, y, w, h, rectStyle, bottomLeftStyle, size, left);
				sc.lineSWInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, left);
				sc.paintBottomInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, right, bottom);
				c.close();
				c.fillAndStroke();
			}
		}
		else if (!top && !right && bottom && left)
		{
			if (rectOutline != 'frame')
			{
				c.begin();
				sc.moveSE(c, x, y, w, h, rectStyle, bottomRightStyle, size, right);
				sc.paintBottom(c, x, y, w, h, rectStyle, bottomLeftStyle, size, left);
				sc.paintSW(c, x, y, w, h, rectStyle, bottomLeftStyle, size, bottom);
				sc.paintLeft(c, x, y, w, h, rectStyle, topLeftStyle, size, top);
		
				if (rectOutline == 'double')
				{
					sc.moveNWInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, top, left);
					sc.paintLeftInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom, left);
					sc.paintSWInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom);
					sc.paintBottomInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, right, bottom);
				}
				
				c.stroke();
			}
			else
			{
				c.begin();
				sc.moveSE(c, x, y, w, h, rectStyle, bottomRightStyle, size, right);
				sc.paintBottom(c, x, y, w, h, rectStyle, bottomLeftStyle, size, left);
				sc.paintSW(c, x, y, w, h, rectStyle, bottomLeftStyle, size, bottom);
				sc.paintLeft(c, x, y, w, h, rectStyle, topLeftStyle, size, top);
				sc.lineNWInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, top, left);
				sc.paintLeftInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom, left);
				sc.paintSWInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom);
				sc.paintBottomInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, right, bottom);
				c.close();
				c.fillAndStroke();
			}
		}
		else if (!top && right && !bottom && !left)
		{
			if (rectOutline != 'frame')
			{
				c.begin();
				sc.moveNE(c, x, y, w, h, rectStyle, topRightStyle, size, top);
				sc.paintRight(c, x, y, w, h, rectStyle, bottomRightStyle, size, bottom);
		
				if (rectOutline == 'double')
				{
					sc.moveSEInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, bottom);
					sc.paintRightInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, top, right);
				}
				
				c.stroke();
			}
			else
			{
				c.begin();
				sc.moveNE(c, x, y, w, h, rectStyle, topRightStyle, size, top);
				sc.paintRight(c, x, y, w, h, rectStyle, bottomRightStyle, size, bottom);
				sc.lineSEInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, bottom);
				sc.paintRightInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, top, right);
				c.close();
				c.fillAndStroke();
			}
		}
		else if (!top && right && !bottom && left)
		{
			if (rectOutline != 'frame')
			{
				c.begin();
				sc.moveSW(c, x, y, w, h, rectStyle, topLeftStyle, size, bottom);
				sc.paintLeft(c, x, y, w, h, rectStyle, topLeftStyle, size, top);
		
				if (rectOutline == 'double')
				{
					sc.moveNWInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, top, left);
					sc.paintLeftInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom, left);
				}
				
				c.stroke();
				
				c.begin();
				sc.moveNE(c, x, y, w, h, rectStyle, topRightStyle, size, top);
				sc.paintRight(c, x, y, w, h, rectStyle, bottomRightStyle, size, bottom);
		
				if (rectOutline == 'double')
				{
					sc.moveSEInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, bottom);
					sc.paintRightInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, top, right);
				}
				
				c.stroke();
			}
			else
			{
				c.begin();
				sc.moveSW(c, x, y, w, h, rectStyle, topLeftStyle, size, bottom);
				sc.paintLeft(c, x, y, w, h, rectStyle, topLeftStyle, size, top);
				sc.lineNWInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, top, left);
				sc.paintLeftInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom, left);
				c.close();
				c.fillAndStroke();
				
				c.begin();
				sc.moveNE(c, x, y, w, h, rectStyle, topRightStyle, size, top);
				sc.paintRight(c, x, y, w, h, rectStyle, bottomRightStyle, size, bottom);
				sc.lineSEInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, bottom);
				sc.paintRightInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, top, right);
				c.close();
				c.fillAndStroke();
			}
		}
		else if (!top && right && bottom && !left)
		{
			if (rectOutline != 'frame')
			{
				c.begin();
				sc.moveNE(c, x, y, w, h, rectStyle, topRightStyle, size, top);
				sc.paintRight(c, x, y, w, h, rectStyle, bottomRightStyle, size, bottom);
				sc.paintSE(c, x, y, w, h, rectStyle, bottomRightStyle, size, right);
				sc.paintBottom(c, x, y, w, h, rectStyle, bottomLeftStyle, size, left);

				if (rectOutline == 'double')
				{
					sc.moveSWInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, left);
					sc.paintBottomInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, right, bottom);
					sc.paintSEInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent);
					sc.paintRightInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, top, right);
				}
				
				c.stroke();
			}
			else
			{
				c.begin();
				sc.moveNE(c, x, y, w, h, rectStyle, topRightStyle, size, top);
				sc.paintRight(c, x, y, w, h, rectStyle, bottomRightStyle, size, bottom);
				sc.paintSE(c, x, y, w, h, rectStyle, bottomRightStyle, size, right);
				sc.paintBottom(c, x, y, w, h, rectStyle, bottomLeftStyle, size, left);
				sc.lineSWInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, left);
				sc.paintBottomInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, right, bottom);
				sc.paintSEInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent);
				sc.paintRightInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, top, right);
				c.close();
				c.fillAndStroke();
			}
		}
		else if (!top && right && bottom && left)
		{
			if (rectOutline != 'frame')
			{
				c.begin();
				sc.moveNE(c, x, y, w, h, rectStyle, topRightStyle, size, top);
				sc.paintRight(c, x, y, w, h, rectStyle, bottomRightStyle, size, bottom);
				sc.paintSE(c, x, y, w, h, rectStyle, bottomRightStyle, size, right);
				sc.paintBottom(c, x, y, w, h, rectStyle, bottomLeftStyle, size, left);
				sc.paintSW(c, x, y, w, h, rectStyle, bottomLeftStyle, size, bottom);
				sc.paintLeft(c, x, y, w, h, rectStyle, topLeftStyle, size, top);
		
				if (rectOutline == 'double')
				{
					sc.moveNWInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, top, left);
					sc.paintLeftInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom, left);
					sc.paintSWInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom);
					sc.paintBottomInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, right, bottom);
					sc.paintSEInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent);
					sc.paintRightInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, top, right);
				}
				
				c.stroke();
			}
			else
			{
				c.begin();
				sc.moveNE(c, x, y, w, h, rectStyle, topRightStyle, size, top);
				sc.paintRight(c, x, y, w, h, rectStyle, bottomRightStyle, size, bottom);
				sc.paintSE(c, x, y, w, h, rectStyle, bottomRightStyle, size, right);
				sc.paintBottom(c, x, y, w, h, rectStyle, bottomLeftStyle, size, left);
				sc.paintSW(c, x, y, w, h, rectStyle, bottomLeftStyle, size, bottom);
				sc.paintLeft(c, x, y, w, h, rectStyle, topLeftStyle, size, top);
				sc.lineNWInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, top, left);
				sc.paintLeftInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom, left);
				sc.paintSWInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom);
				sc.paintBottomInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, right, bottom);
				sc.paintSEInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent);
				sc.paintRightInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, top, right);
				c.close();
				c.fillAndStroke();
			}
		}
		else if (top && !right && !bottom && !left)
		{
			if (rectOutline != 'frame')
			{
				c.begin();
				sc.moveNW(c, x, y, w, h, rectStyle, topLeftStyle, size, left);
				sc.paintTop(c, x, y, w, h, rectStyle, topRightStyle, size, right);
		
				if (rectOutline == 'double')
				{
					sc.moveNEInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, right);
					sc.paintTopInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, left, top);
				}
				
				c.stroke();
			}
			else
			{
				c.begin();
				sc.moveNW(c, x, y, w, h, rectStyle, topLeftStyle, size, left);
				sc.paintTop(c, x, y, w, h, rectStyle, topRightStyle, size, right);
				sc.lineNEInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, right);
				sc.paintTopInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, left, top);
				c.close();
				c.fillAndStroke();
			}
		}
		else if (top && !right && !bottom && left)
		{
			if (rectOutline != 'frame')
			{
				c.begin();
				sc.moveSW(c, x, y, w, h, rectStyle, bottomLeftStyle, size, bottom);
				sc.paintLeft(c, x, y, w, h, rectStyle, topLeftStyle, size, top);
				sc.paintNW(c, x, y, w, h, rectStyle, topLeftStyle, size, left);
				sc.paintTop(c, x, y, w, h, rectStyle, topRightStyle, size, right);
		
				if (rectOutline == 'double')
				{
					sc.moveNEInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, right);
					sc.paintTopInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, left, top);
					sc.paintNWInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent);
					sc.paintLeftInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom, left);
				}
				
				c.stroke();
			}
			else
			{
				c.begin();
				sc.moveSW(c, x, y, w, h, rectStyle, bottomLeftStyle, size, bottom);
				sc.paintLeft(c, x, y, w, h, rectStyle, topLeftStyle, size, top);
				sc.paintNW(c, x, y, w, h, rectStyle, topLeftStyle, size, left);
				sc.paintTop(c, x, y, w, h, rectStyle, topRightStyle, size, right);
				sc.lineNEInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, right);
				sc.paintTopInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, left, top);
				sc.paintNWInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent);
				sc.paintLeftInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom, left);
				c.close();
				c.fillAndStroke();
			}
		}
		else if (top && !right && bottom && !left)
		{
			if (rectOutline != 'frame')
			{
				c.begin();
				sc.moveNW(c, x, y, w, h, rectStyle, topLeftStyle, size, left);
				sc.paintTop(c, x, y, w, h, rectStyle, topRightStyle, size, right);
		
				if (rectOutline == 'double')
				{
					sc.moveNEInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, right);
					sc.paintTopInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, left, top);
				}
				
				c.stroke();
		
				c.begin();
				sc.moveSE(c, x, y, w, h, rectStyle, bottomRightStyle, size, right);
				sc.paintBottom(c, x, y, w, h, rectStyle, bottomLeftStyle, size, left);
		
				if (rectOutline == 'double')
				{
					sc.moveSWInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, left);
					sc.paintBottomInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, right, bottom);
				}
				
				c.stroke();
			}
			else
			{
				c.begin();
				sc.moveNW(c, x, y, w, h, rectStyle, topLeftStyle, size, left);
				sc.paintTop(c, x, y, w, h, rectStyle, topRightStyle, size, right);
				sc.lineNEInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, right);
				sc.paintTopInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, left, top);
				c.close();
				c.fillAndStroke();
		
				c.begin();
				sc.moveSE(c, x, y, w, h, rectStyle, bottomRightStyle, size, right);
				sc.paintBottom(c, x, y, w, h, rectStyle, bottomLeftStyle, size, left);
				sc.lineSWInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, left);
				sc.paintBottomInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, right, bottom);
				c.close();
				c.fillAndStroke();
			}
		}
		else if (top && !right && bottom && left)
		{
			if (rectOutline != 'frame')
			{
				c.begin();
				sc.moveSE(c, x, y, w, h, rectStyle, bottomRightStyle, size, right);
				sc.paintBottom(c, x, y, w, h, rectStyle, bottomLeftStyle, size, left);
				sc.paintSW(c, x, y, w, h, rectStyle, bottomLeftStyle, size, bottom);
				sc.paintLeft(c, x, y, w, h, rectStyle, topLeftStyle, size, top);
				sc.paintNW(c, x, y, w, h, rectStyle, topLeftStyle, size, left);
				sc.paintTop(c, x, y, w, h, rectStyle, topRightStyle, size, right);
		
				if (rectOutline == 'double')
				{
					sc.moveNEInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, right);
					sc.paintTopInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, left, top);
					sc.paintNWInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent);
					sc.paintLeftInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom, left);
					sc.paintSWInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom);
					sc.paintBottomInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, right, bottom);
				}
				
				c.stroke();
			}
			else
			{
				c.begin();
				sc.moveSE(c, x, y, w, h, rectStyle, bottomRightStyle, size, right);
				sc.paintBottom(c, x, y, w, h, rectStyle, bottomLeftStyle, size, left);
				sc.paintSW(c, x, y, w, h, rectStyle, bottomLeftStyle, size, bottom);
				sc.paintLeft(c, x, y, w, h, rectStyle, topLeftStyle, size, top);
				sc.paintNW(c, x, y, w, h, rectStyle, topLeftStyle, size, left);
				sc.paintTop(c, x, y, w, h, rectStyle, topRightStyle, size, right);
				sc.lineNEInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, right);
				sc.paintTopInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, left, top);
				sc.paintNWInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent);
				sc.paintLeftInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom, left);
				sc.paintSWInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom);
				sc.paintBottomInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, right, bottom);
				c.close();
				c.fillAndStroke();
			}
		}
		else if (top && right && !bottom && !left)
		{
			if (rectOutline != 'frame')
			{
				c.begin();
				sc.moveNW(c, x, y, w, h, rectStyle, topLeftStyle, size, left);
				sc.paintTop(c, x, y, w, h, rectStyle, topRightStyle, size, right);
				sc.paintNE(c, x, y, w, h, rectStyle, topRightStyle, size, top);
				sc.paintRight(c, x, y, w, h, rectStyle, bottomRightStyle, size, bottom);
		
				if (rectOutline == 'double')
				{
					sc.moveSEInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, bottom);
					sc.paintRightInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, top, right);
					sc.paintNEInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent);
					sc.paintTopInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, left, top);
				}
				
				c.stroke();
			}
			else
			{
				c.begin();
				sc.moveNW(c, x, y, w, h, rectStyle, topLeftStyle, size, left);
				sc.paintTop(c, x, y, w, h, rectStyle, topRightStyle, size, right);
				sc.paintNE(c, x, y, w, h, rectStyle, topRightStyle, size, top);
				sc.paintRight(c, x, y, w, h, rectStyle, bottomRightStyle, size, bottom);
				sc.lineSEInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, bottom);
				sc.paintRightInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, top, right);
				sc.paintNEInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent);
				sc.paintTopInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, left, top);
				c.close();
				c.fillAndStroke();
			}
		}
		else if (top && right && !bottom && left)
		{
			if (rectOutline != 'frame')
			{
				c.begin();
				sc.moveSW(c, x, y, w, h, rectStyle, bottomLeftStyle, size, bottom);
				sc.paintLeft(c, x, y, w, h, rectStyle, topLeftStyle, size, top);
				sc.paintNW(c, x, y, w, h, rectStyle, topLeftStyle, size, left);
				sc.paintTop(c, x, y, w, h, rectStyle, topRightStyle, size, right);
				sc.paintNE(c, x, y, w, h, rectStyle, topRightStyle, size, top);
				sc.paintRight(c, x, y, w, h, rectStyle, bottomRightStyle, size, bottom);
		
				if (rectOutline == 'double')
				{
					sc.moveSEInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, bottom);
					sc.paintRightInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, top, right);
					sc.paintNEInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent);
					sc.paintTopInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, left, top);
					sc.paintNWInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent);
					sc.paintLeftInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom, left);
				}
				
				c.stroke();
			}
			else
			{
				c.begin();
				sc.moveSW(c, x, y, w, h, rectStyle, bottomLeftStyle, size, bottom);
				sc.paintLeft(c, x, y, w, h, rectStyle, topLeftStyle, size, top);
				sc.paintNW(c, x, y, w, h, rectStyle, topLeftStyle, size, left);
				sc.paintTop(c, x, y, w, h, rectStyle, topRightStyle, size, right);
				sc.paintNE(c, x, y, w, h, rectStyle, topRightStyle, size, top);
				sc.paintRight(c, x, y, w, h, rectStyle, bottomRightStyle, size, bottom);
				sc.lineSEInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, bottom);
				sc.paintRightInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, top, right);
				sc.paintNEInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent);
				sc.paintTopInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, left, top);
				sc.paintNWInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent);
				sc.paintLeftInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom, left);
				c.close();
				c.fillAndStroke();
			}
		}
		else if (top && right && bottom && !left)
		{
			if (rectOutline != 'frame')
			{
				c.begin();
				sc.moveNW(c, x, y, w, h, rectStyle, topLeftStyle, size, left);
				sc.paintTop(c, x, y, w, h, rectStyle, topRightStyle, size, right);
				sc.paintNE(c, x, y, w, h, rectStyle, topRightStyle, size, top);
				sc.paintRight(c, x, y, w, h, rectStyle, bottomRightStyle, size, bottom);
				sc.paintSE(c, x, y, w, h, rectStyle, bottomRightStyle, size, right);
				sc.paintBottom(c, x, y, w, h, rectStyle, bottomLeftStyle, size, left);
		
				if (rectOutline == 'double')
				{
					sc.moveSWInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, left);
					sc.paintBottomInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, right, bottom);
					sc.paintSEInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent);
					sc.paintRightInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, top, right);
					sc.paintNEInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent);
					sc.paintTopInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, left, top);
				}
				
				c.stroke();
			}
			else
			{
				c.begin();
				sc.moveNW(c, x, y, w, h, rectStyle, topLeftStyle, size, left);
				sc.paintTop(c, x, y, w, h, rectStyle, topRightStyle, size, right);
				sc.paintNE(c, x, y, w, h, rectStyle, topRightStyle, size, top);
				sc.paintRight(c, x, y, w, h, rectStyle, bottomRightStyle, size, bottom);
				sc.paintSE(c, x, y, w, h, rectStyle, bottomRightStyle, size, right);
				sc.paintBottom(c, x, y, w, h, rectStyle, bottomLeftStyle, size, left);
				sc.lineSWInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, left);
				sc.paintBottomInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, right, bottom);
				sc.paintSEInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent);
				sc.paintRightInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, top, right);
				sc.paintNEInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent);
				sc.paintTopInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, left, top);
				c.close();
				c.fillAndStroke();
			}
		}
		else if (top && right && bottom && left)
		{
			if (rectOutline != 'frame')
			{
				c.begin();
				sc.moveNW(c, x, y, w, h, rectStyle, topLeftStyle, size, left);
				sc.paintNW(c, x, y, w, h, rectStyle, topLeftStyle, size, left);
				sc.paintTop(c, x, y, w, h, rectStyle, topRightStyle, size, right);
				sc.paintNE(c, x, y, w, h, rectStyle, topRightStyle, size, top);
				sc.paintRight(c, x, y, w, h, rectStyle, bottomRightStyle, size, bottom);
				sc.paintSE(c, x, y, w, h, rectStyle, bottomRightStyle, size, right);
				sc.paintBottom(c, x, y, w, h, rectStyle, bottomLeftStyle, size, left);
				sc.paintSW(c, x, y, w, h, rectStyle, bottomLeftStyle, size, bottom);
				sc.paintLeft(c, x, y, w, h, rectStyle, topLeftStyle, size, top);
				c.close();
				
				if (rectOutline == 'double')
				{
					sc.moveSWInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, left);
					sc.paintSWInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom);
					sc.paintBottomInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, right, bottom);
					sc.paintSEInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent);
					sc.paintRightInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, top, right);
					sc.paintNEInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent);
					sc.paintTopInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, left, top);
					sc.paintNWInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent);
					sc.paintLeftInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom, left);
					c.close();
				}
				
				c.stroke();
			}
			else
			{
				c.begin();
				sc.moveNW(c, x, y, w, h, rectStyle, topLeftStyle, size, left);
				sc.paintNW(c, x, y, w, h, rectStyle, topLeftStyle, size, left);
				sc.paintTop(c, x, y, w, h, rectStyle, topRightStyle, size, right);
				sc.paintNE(c, x, y, w, h, rectStyle, topRightStyle, size, top);
				sc.paintRight(c, x, y, w, h, rectStyle, bottomRightStyle, size, bottom);
				sc.paintSE(c, x, y, w, h, rectStyle, bottomRightStyle, size, right);
				sc.paintBottom(c, x, y, w, h, rectStyle, bottomLeftStyle, size, left);
				sc.paintSW(c, x, y, w, h, rectStyle, bottomLeftStyle, size, bottom);
				sc.paintLeft(c, x, y, w, h, rectStyle, topLeftStyle, size, top);
				c.close();
				sc.moveSWInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, left);
				sc.paintSWInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom);
				sc.paintBottomInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, right, bottom);
				sc.paintSEInner(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent);
				sc.paintRightInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent, top, right);
				sc.paintNEInner(c, x, y, w, h, rectStyle, topRightStyle, size, indent);
				sc.paintTopInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, left, top);
				sc.paintNWInner(c, x, y, w, h, rectStyle, topLeftStyle, size, indent);
				sc.paintLeftInner(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom, left);
				c.close();
				c.fillAndStroke();
			}
		}

		c.begin();
		sc.paintFolds(c, x, y, w, h, rectStyle, topLeftStyle, topRightStyle, bottomRightStyle, bottomLeftStyle, size, top, right, bottom, left);
		c.stroke();
	};

	mxShapeBasicRect2.prototype.moveNW = function(c, x, y, w, h, rectStyle, topLeftStyle, size, left)
	{
		if((topLeftStyle == 'square' || (topLeftStyle == 'default' && rectStyle == 'square' )) || !left)
		{
			c.moveTo(0, 0);
		}
		else
		{
			c.moveTo(0, size);
		}
	};

	mxShapeBasicRect2.prototype.moveNE = function(c, x, y, w, h, rectStyle, topRightStyle, size, top)
	{
		if((topRightStyle == 'square' || (topRightStyle == 'default' && rectStyle == 'square' )) || !top)
		{
			c.moveTo(w, 0);
		}
		else
		{
			c.moveTo(w - size, 0);
		}
	};

	mxShapeBasicRect2.prototype.moveSE = function(c, x, y, w, h, rectStyle, bottomRightStyle, size, right)
	{
		if((bottomRightStyle == 'square' || (bottomRightStyle == 'default' && rectStyle == 'square' )) || !right)
		{
			c.moveTo(w, h);
		}
		else
		{
			c.moveTo(w, h - size);
		}
	};

	mxShapeBasicRect2.prototype.moveSW = function(c, x, y, w, h, rectStyle, bottomLeftStyle, size, bottom)
	{
		if((bottomLeftStyle == 'square' || (bottomLeftStyle == 'default' && rectStyle == 'square' )) || !bottom)
		{
			c.moveTo(0, h);
		}
		else
		{
			c.moveTo(size, h);
		}
	};

	mxShapeBasicRect2.prototype.paintNW = function(c, x, y, w, h, rectStyle, topLeftStyle, size, left)
	{
		if (!left)
		{
			c.lineTo(0, 0);
		}
		else if((topLeftStyle == 'rounded' || (topLeftStyle == 'default' && rectStyle == 'rounded' )) ||
				(topLeftStyle == 'invRound' || (topLeftStyle == 'default' && rectStyle == 'invRound' )) )
		{
			var inv = 0;
			
			if (topLeftStyle == 'rounded' || (topLeftStyle == 'default' && rectStyle == 'rounded' ))
			{
				inv = 1;
			}
			
			c.arcTo(size, size, 0, 0, inv, size, 0);
		}
		else if((topLeftStyle == 'snip' || (topLeftStyle == 'default' && rectStyle == 'snip' )) ||
				(topLeftStyle == 'fold' || (topLeftStyle == 'default' && rectStyle == 'fold' )))
		{
			c.lineTo(size, 0);
		}
	};

	mxShapeBasicRect2.prototype.paintTop = function(c, x, y, w, h, rectStyle, topRightStyle, size, right)
	{
		if((topRightStyle == 'square' || (topRightStyle == 'default' && rectStyle == 'square' )) || !right)
		{
			c.lineTo(w, 0);
		}
		else
		{
			c.lineTo(w - size, 0);
		}
	};

	mxShapeBasicRect2.prototype.paintNE = function(c, x, y, w, h, rectStyle, topRightStyle, size, top)
	{
		if (!top)
		{
			c.lineTo(w, 0);
		}
		else if((topRightStyle == 'rounded' || (topRightStyle == 'default' && rectStyle == 'rounded' )) ||
				(topRightStyle == 'invRound' || (topRightStyle == 'default' && rectStyle == 'invRound' )) )
		{
			var inv = 0;
			
			if (topRightStyle == 'rounded' || (topRightStyle == 'default' && rectStyle == 'rounded' ))
			{
				inv = 1;
			}
			
			c.arcTo(size, size, 0, 0, inv, w, size);
		}
		else if((topRightStyle == 'snip' || (topRightStyle == 'default' && rectStyle == 'snip' )) ||
				(topRightStyle == 'fold' || (topRightStyle == 'default' && rectStyle == 'fold' )))
		{
			c.lineTo(w, size);
		}
	};

	mxShapeBasicRect2.prototype.paintRight = function(c, x, y, w, h, rectStyle, bottomRightStyle, size, bottom)
	{
		if((bottomRightStyle == 'square' || (bottomRightStyle == 'default' && rectStyle == 'square' )) || !bottom)
		{
			c.lineTo(w, h);
		}
		else
		{
			c.lineTo(w, h - size);
		}
	};

	mxShapeBasicRect2.prototype.paintLeft = function(c, x, y, w, h, rectStyle, topLeftStyle, size, top)
	{
		if((topLeftStyle == 'square' || (topLeftStyle == 'default' && rectStyle == 'square' )) || !top)
		{
			c.lineTo(0, 0);
		}
		else
		{
			c.lineTo(0, size);
		}
	};

	mxShapeBasicRect2.prototype.paintSE = function(c, x, y, w, h, rectStyle, bottomRightStyle, size, right)
	{
		if (!right)
		{
			c.lineTo(w, h);
		}
		else if((bottomRightStyle == 'rounded' || (bottomRightStyle == 'default' && rectStyle == 'rounded' )) ||
				(bottomRightStyle == 'invRound' || (bottomRightStyle == 'default' && rectStyle == 'invRound' )) )
		{
			var inv = 0;
			
			if (bottomRightStyle == 'rounded' || (bottomRightStyle == 'default' && rectStyle == 'rounded' ))
			{
				inv = 1;
			}
			
			c.arcTo(size, size, 0, 0, inv, w - size, h);
		}
		else if((bottomRightStyle == 'snip' || (bottomRightStyle == 'default' && rectStyle == 'snip' )) ||
				(bottomRightStyle == 'fold' || (bottomRightStyle == 'default' && rectStyle == 'fold' )))
		{
			c.lineTo(w - size, h);
		}
	};

	mxShapeBasicRect2.prototype.paintBottom = function(c, x, y, w, h, rectStyle, bottomLeftStyle, size, left)
	{
		if((bottomLeftStyle == 'square' || (bottomLeftStyle == 'default' && rectStyle == 'square' )) || !left)
		{
			c.lineTo(0, h);
		}
		else
		{
			c.lineTo(size, h);
		}
	};

	mxShapeBasicRect2.prototype.paintSW = function(c, x, y, w, h, rectStyle, bottomLeftStyle, size, bottom)
	{
		if (!bottom)
		{
			c.lineTo(0, h);
		}
		else if((bottomLeftStyle == 'rounded' || (bottomLeftStyle == 'default' && rectStyle == 'rounded' )) ||
				(bottomLeftStyle == 'invRound' || (bottomLeftStyle == 'default' && rectStyle == 'invRound' )) )
		{
			var inv = 0;
			
			if (bottomLeftStyle == 'rounded' || (bottomLeftStyle == 'default' && rectStyle == 'rounded' ))
			{
				inv = 1;
			}
			
			c.arcTo(size, size, 0, 0, inv, 0, h - size);
		}
		else if((bottomLeftStyle == 'snip' || (bottomLeftStyle == 'default' && rectStyle == 'snip' )) ||
				(bottomLeftStyle == 'fold' || (bottomLeftStyle == 'default' && rectStyle == 'fold' )))
		{
			c.lineTo(0, h - size);
		}
	};

	mxShapeBasicRect2.prototype.paintNWInner = function(c, x, y, w, h, rectStyle, topLeftStyle, size, indent)
	{
		if(topLeftStyle == 'rounded' || (topLeftStyle == 'default' && rectStyle == 'rounded' ))
		{
			c.arcTo(size - indent * 0.5, size - indent * 0.5, 0, 0, 0, indent, indent * 0.5 + size);
		}
		else if(topLeftStyle == 'invRound' || (topLeftStyle == 'default' && rectStyle == 'invRound' ))
		{
			c.arcTo(size + indent, size + indent, 0, 0, 1, indent, indent + size);
		}
		else if(topLeftStyle == 'snip' || (topLeftStyle == 'default' && rectStyle == 'snip' ))
		{
			c.lineTo(indent, indent * 0.5 + size);
		}
		else if(topLeftStyle == 'fold' || (topLeftStyle == 'default' && rectStyle == 'fold' ))
		{
			c.lineTo(indent + size, indent + size);
			c.lineTo(indent, indent + size);
		}
	};

	mxShapeBasicRect2.prototype.paintTopInner = function(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, left, top)
	{
		if (!left && !top)
		{
			c.lineTo(0, 0);
		}
		else if (!left && top)
		{
			c.lineTo(0, indent);
		}
		else if (left && !top)
		{
			c.lineTo(indent, 0);
		}
		else if (!left)
		{
			c.lineTo(0, indent);
		}
		else if(topLeftStyle == 'square' || (topLeftStyle == 'default' && rectStyle == 'square' ))
		{
			c.lineTo(indent, indent);
		}
		else if((topLeftStyle == 'rounded' || (topLeftStyle == 'default' && rectStyle == 'rounded' )) ||
				(topLeftStyle == 'snip' || (topLeftStyle == 'default' && rectStyle == 'snip' )))
		{
			c.lineTo(size + indent * 0.5, indent);
		}
		else
		{
			c.lineTo(size + indent, indent);
		}
	};

	mxShapeBasicRect2.prototype.paintNEInner = function(c, x, y, w, h, rectStyle, topRightStyle, size, indent)
	{
		if(topRightStyle == 'rounded' || (topRightStyle == 'default' && rectStyle == 'rounded' ))
		{
			c.arcTo(size - indent * 0.5, size - indent * 0.5, 0, 0, 0, w - size - indent * 0.5, indent);
		}
		else if(topRightStyle == 'invRound' || (topRightStyle == 'default' && rectStyle == 'invRound' ))
		{
			c.arcTo(size + indent, size + indent, 0, 0, 1, w - size - indent, indent);
		}
		else if(topRightStyle == 'snip' || (topRightStyle == 'default' && rectStyle == 'snip' ))
		{
			c.lineTo(w - size - indent * 0.5, indent);
		}
		else if(topRightStyle == 'fold' || (topRightStyle == 'default' && rectStyle == 'fold' ))
		{
			c.lineTo(w - size - indent, size + indent);
			c.lineTo(w - size - indent, indent);
		}
	};

	mxShapeBasicRect2.prototype.paintRightInner = function(c, x, y, w, h, rectStyle, topRightStyle, size, indent, top, right)
	{
		if (!top && !right)
		{
			c.lineTo(w, 0);
		}
		else if (!top && right)
		{
			c.lineTo(w - indent, 0);
		}
		else if (top && !right)
		{
			c.lineTo(w, indent);
		}
		else if (!top)
		{
			c.lineTo(w - indent, 0);
		}
		else if(topRightStyle == 'square' || (topRightStyle == 'default' && rectStyle == 'square' ))
		{
			c.lineTo(w - indent, indent);
		}
		else if((topRightStyle == 'rounded' || (topRightStyle == 'default' && rectStyle == 'rounded' )) ||
				(topRightStyle == 'snip' || (topRightStyle == 'default' && rectStyle == 'snip' )))
		{
			c.lineTo(w - indent, size + indent * 0.5);
		}
		else
		{
			c.lineTo(w - indent, size + indent);
		}
	};

	mxShapeBasicRect2.prototype.paintLeftInner = function(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom, left)
	{
		if (!bottom && !left)
		{
			c.lineTo(0, h);
		}
		else if (!bottom && left)
		{
			c.lineTo(indent, h);
		}
		else if (bottom && !left)
		{
			c.lineTo(0, h - indent);
		}
		else if (!bottom)
		{
			c.lineTo(indent, h);
		}
		else if(bottomLeftStyle == 'square' || (bottomLeftStyle == 'default' && rectStyle == 'square' ))
		{
			c.lineTo(indent, h - indent);
		}
		else if((bottomLeftStyle == 'rounded' || (bottomLeftStyle == 'default' && rectStyle == 'rounded' )) ||
				(bottomLeftStyle == 'snip' || (bottomLeftStyle == 'default' && rectStyle == 'snip' )))
		{
			c.lineTo(indent, h - size - indent * 0.5);
		}
		else
		{
			c.lineTo(indent, h - size - indent);
		}
	};

	mxShapeBasicRect2.prototype.paintSEInner = function(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent)
	{
		if(bottomRightStyle == 'rounded' || (bottomRightStyle == 'default' && rectStyle == 'rounded' ))
		{
			c.arcTo(size - indent * 0.5, size - indent * 0.5, 0, 0, 0, w - indent, h - size - indent * 0.5);
		}
		else if(bottomRightStyle == 'invRound' || (bottomRightStyle == 'default' && rectStyle == 'invRound' ))
		{
			c.arcTo(size + indent, size + indent, 0, 0, 1, w - indent, h - size - indent);
		}
		else if(bottomRightStyle == 'snip' || (bottomRightStyle == 'default' && rectStyle == 'snip' ))
		{
			c.lineTo(w - indent, h - size - indent * 0.5);
		}
		else if(bottomRightStyle == 'fold' || (bottomRightStyle == 'default' && rectStyle == 'fold' ))
		{
			c.lineTo(w - size - indent, h - size - indent);
			c.lineTo(w - indent, h - size - indent);
		}
	};

	mxShapeBasicRect2.prototype.paintBottomInner = function(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, right, bottom)
	{
		if (!right && !bottom)
		{
			c.lineTo(w, h);
		}
		else if (!right && bottom)
		{
			c.lineTo(w, h - indent);
		}
		else if (right && !bottom)
		{
			c.lineTo(w - indent, h);
		}
		else if((bottomRightStyle == 'square' || (bottomRightStyle == 'default' && rectStyle == 'square' )) || !right)
		{
			c.lineTo(w - indent, h - indent);
		}
		else if((bottomRightStyle == 'rounded' || (bottomRightStyle == 'default' && rectStyle == 'rounded' )) ||
				(bottomRightStyle == 'snip' || (bottomRightStyle == 'default' && rectStyle == 'snip' )))
		{
			c.lineTo(w - size - indent * 0.5, h - indent);
		}
		else
		{
			c.lineTo(w - size - indent, h - indent);
		}
	};

	mxShapeBasicRect2.prototype.paintSWInner = function(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, bottom)
	{
		if (!bottom)
		{
			c.lineTo(indent, h);
		}
		else if(bottomLeftStyle == 'square' || (bottomLeftStyle == 'default' && rectStyle == 'square' ))
		{
			c.lineTo(indent, h - indent);
		}
		else if(bottomLeftStyle == 'rounded' || (bottomLeftStyle == 'default' && rectStyle == 'rounded' ))
		{
			c.arcTo(size - indent * 0.5, size - indent * 0.5, 0, 0, 0, size + indent * 0.5, h - indent);
		}
		else if(bottomLeftStyle == 'invRound' || (bottomLeftStyle == 'default' && rectStyle == 'invRound' ))
		{
			c.arcTo(size + indent, size + indent, 0, 0, 1, size + indent, h - indent);
		}
		else if(bottomLeftStyle == 'snip' || (bottomLeftStyle == 'default' && rectStyle == 'snip' ))
		{
			c.lineTo(size + indent * 0.5, h - indent);
		}
		else if(bottomLeftStyle == 'fold' || (bottomLeftStyle == 'default' && rectStyle == 'fold' ))
		{
			c.lineTo(indent + size, h - size - indent);
			c.lineTo(indent + size, h - indent);
		}
	};

	mxShapeBasicRect2.prototype.moveSWInner = function(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, left)
	{
		if (!left)
		{
			c.moveTo(0, h - indent);
		}
		else if(bottomLeftStyle == 'square' || (bottomLeftStyle == 'default' && rectStyle == 'square' ))
		{
			c.moveTo(indent, h - indent);
		}
		else if((bottomLeftStyle == 'rounded' || (bottomLeftStyle == 'default' && rectStyle == 'rounded' )) ||
				(bottomLeftStyle == 'snip' || (bottomLeftStyle == 'default' && rectStyle == 'snip' )))
		{
			c.moveTo(indent, h - size - indent * 0.5);
		}
		else if((bottomLeftStyle == 'invRound' || (bottomLeftStyle == 'default' && rectStyle == 'invRound' )) ||
				(bottomLeftStyle == 'fold' || (bottomLeftStyle == 'default' && rectStyle == 'fold' )))
		{
			c.moveTo(indent, h - size - indent);
		}
	};

	mxShapeBasicRect2.prototype.lineSWInner = function(c, x, y, w, h, rectStyle, bottomLeftStyle, size, indent, left)
	{
		if (!left)
		{
			c.lineTo(0, h - indent);
		}
		else if(bottomLeftStyle == 'square' || (bottomLeftStyle == 'default' && rectStyle == 'square' ))
		{
			c.lineTo(indent, h - indent);
		}
		else if((bottomLeftStyle == 'rounded' || (bottomLeftStyle == 'default' && rectStyle == 'rounded' )) ||
				(bottomLeftStyle == 'snip' || (bottomLeftStyle == 'default' && rectStyle == 'snip' )))
		{
			c.lineTo(indent, h - size - indent * 0.5);
		}
		else if((bottomLeftStyle == 'invRound' || (bottomLeftStyle == 'default' && rectStyle == 'invRound' )) ||
				(bottomLeftStyle == 'fold' || (bottomLeftStyle == 'default' && rectStyle == 'fold' )))
		{
				c.lineTo(indent, h - size - indent);
		}
	};

	mxShapeBasicRect2.prototype.moveSEInner = function(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, bottom)
	{
		if (!bottom)
		{
			c.moveTo(w - indent, h);
		}
		else if(bottomRightStyle == 'square' || (bottomRightStyle == 'default' && rectStyle == 'square' ))
		{
			c.moveTo(w - indent, h - indent);
		}
		else if((bottomRightStyle == 'rounded' || (bottomRightStyle == 'default' && rectStyle == 'rounded' )) ||
				(bottomRightStyle == 'snip' || (bottomRightStyle == 'default' && rectStyle == 'snip' )))
		{
			c.moveTo(w - indent, h - size - indent * 0.5);
		}
		else if((bottomRightStyle == 'invRound' || (bottomRightStyle == 'default' && rectStyle == 'invRound' )) ||
				(bottomRightStyle == 'fold' || (bottomRightStyle == 'default' && rectStyle == 'fold' )))
		{
			c.moveTo(w - indent, h - size - indent);
		}
	};

	mxShapeBasicRect2.prototype.lineSEInner = function(c, x, y, w, h, rectStyle, bottomRightStyle, size, indent, bottom)
	{
		if (!bottom)
		{
			c.lineTo(w - indent, h);
		}
		else if(bottomRightStyle == 'square' || (bottomRightStyle == 'default' && rectStyle == 'square' ))
		{
			c.lineTo(w - indent, h - indent);
		}
		else if((bottomRightStyle == 'rounded' || (bottomRightStyle == 'default' && rectStyle == 'rounded' )) ||
				(bottomRightStyle == 'snip' || (bottomRightStyle == 'default' && rectStyle == 'snip' )))
		{
			c.lineTo(w - indent, h - size - indent * 0.5);
		}
		else if((bottomRightStyle == 'invRound' || (bottomRightStyle == 'default' && rectStyle == 'invRound' )) ||
				(bottomRightStyle == 'fold' || (bottomRightStyle == 'default' && rectStyle == 'fold' )))
		{
			c.lineTo(w - indent, h - size - indent);
		}
	};

	mxShapeBasicRect2.prototype.moveNEInner = function(c, x, y, w, h, rectStyle, topRightStyle, size, indent, right)
	{
		if (!right)
		{
			c.moveTo(w, indent);
		}
		else if((topRightStyle == 'square' || (topRightStyle == 'default' && rectStyle == 'square' )) || right)
		{
			c.moveTo(w - indent, indent);
		}
		else if((topRightStyle == 'rounded' || (topRightStyle == 'default' && rectStyle == 'rounded' )) ||
				(topRightStyle == 'snip' || (topRightStyle == 'default' && rectStyle == 'snip' )))
		{
			c.moveTo(w - indent, size + indent * 0.5);
		}
		else if((topRightStyle == 'invRound' || (topRightStyle == 'default' && rectStyle == 'invRound' )) ||
				(topRightStyle == 'fold' || (topRightStyle == 'default' && rectStyle == 'fold' )))
		{
			c.moveTo(w - indent, size + indent);
		}
	};

	mxShapeBasicRect2.prototype.lineNEInner = function(c, x, y, w, h, rectStyle, topRightStyle, size, indent, right)
	{
		if (!right)
		{
			c.lineTo(w, indent);
		}
		else if((topRightStyle == 'square' || (topRightStyle == 'default' && rectStyle == 'square' )) || right)
		{
			c.lineTo(w - indent, indent);
		}
		else if((topRightStyle == 'rounded' || (topRightStyle == 'default' && rectStyle == 'rounded' )) ||
				(topRightStyle == 'snip' || (topRightStyle == 'default' && rectStyle == 'snip' )))
		{
			c.lineTo(w - indent, size + indent * 0.5);
		}
		else if((topRightStyle == 'invRound' || (topRightStyle == 'default' && rectStyle == 'invRound' )) ||
				(topRightStyle == 'fold' || (topRightStyle == 'default' && rectStyle == 'fold' )))
		{
			c.lineTo(w - indent, size + indent);
		}
	};

	mxShapeBasicRect2.prototype.moveNWInner = function(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, top, left)
	{
		if (!top && !left)
		{
			c.moveTo(0, 0);
		}
		else if (!top && left)
		{
			c.moveTo(indent, 0);
		}
		else if (top && !left)
		{
			c.moveTo(0, indent);
		}
		else if(topLeftStyle == 'square' || (topLeftStyle == 'default' && rectStyle == 'square' ))
		{
			c.moveTo(indent, indent);
		}
		else if((topLeftStyle == 'rounded' || (topLeftStyle == 'default' && rectStyle == 'rounded' )) ||
				(topLeftStyle == 'snip' || (topLeftStyle == 'default' && rectStyle == 'snip' )))
		{
			c.moveTo(indent, size + indent * 0.5);
		}
		else if((topLeftStyle == 'invRound' || (topLeftStyle == 'default' && rectStyle == 'invRound' )) ||
				(topLeftStyle == 'fold' || (topLeftStyle == 'default' && rectStyle == 'fold' )))
		{
			c.moveTo(indent, size + indent);
		}
	};

	mxShapeBasicRect2.prototype.lineNWInner = function(c, x, y, w, h, rectStyle, topLeftStyle, size, indent, top, left)
	{
		if (!top && !left)
		{
			c.lineTo(0, 0);
		}
		else if (!top && left)
		{
			c.lineTo(indent, 0);
		}
		else if (top && !left)
		{
			c.lineTo(0, indent);
		}
		else if(topLeftStyle == 'square' || (topLeftStyle == 'default' && rectStyle == 'square' ))
		{
			c.lineTo(indent, indent);
		}
		else if((topLeftStyle == 'rounded' || (topLeftStyle == 'default' && rectStyle == 'rounded' )) ||
				(topLeftStyle == 'snip' || (topLeftStyle == 'default' && rectStyle == 'snip' )))
		{
			c.lineTo(indent, size + indent * 0.5);
		}
		else if((topLeftStyle == 'invRound' || (topLeftStyle == 'default' && rectStyle == 'invRound' )) ||
				(topLeftStyle == 'fold' || (topLeftStyle == 'default' && rectStyle == 'fold' )))
		{
			c.lineTo(indent, size + indent);
		}
	};

	mxShapeBasicRect2.prototype.paintFolds = function(c, x, y, w, h, rectStyle, topLeftStyle, topRightStyle, bottomRightStyle, bottomLeftStyle, size, top, right, bottom, left)
	{
		if (rectStyle == 'fold' || topLeftStyle == 'fold' || topRightStyle == 'fold' || bottomRightStyle == 'fold' || bottomLeftStyle == 'fold')
		{
			if ((topLeftStyle == 'fold' || (topLeftStyle == 'default' && rectStyle == 'fold' )) && (top && left))
			{
				c.moveTo(0, size);
				c.lineTo(size, size);
				c.lineTo(size, 0);
			}
			
			if ((topRightStyle == 'fold' || (topRightStyle == 'default' && rectStyle == 'fold' )) && (top && right))
			{
				c.moveTo(w - size, 0);
				c.lineTo(w - size, size);
				c.lineTo(w, size);
			}
			
			if ((bottomRightStyle == 'fold' || (bottomRightStyle == 'default' && rectStyle == 'fold' )) && (bottom && right))
			{
				c.moveTo(w - size, h);
				c.lineTo(w - size, h - size);
				c.lineTo(w, h - size);
			}
			
			if ((bottomLeftStyle == 'fold' || (bottomLeftStyle == 'default' && rectStyle == 'fold' )) && (bottom && left))
			{
				c.moveTo(0, h - size);
				c.lineTo(size, h - size);
				c.lineTo(size, h);
			}
		}
	};

	mxCellRenderer.registerShape(mxShapeBasicRect2.prototype.cst.RECT2, mxShapeBasicRect2);

	mxShapeBasicRect2.prototype.constraints = null;

	// FilledEdge shape
	function FilledEdge()
	{
		mxConnector.call(this);
	};
	mxUtils.extend(FilledEdge, mxConnector);
	
	FilledEdge.prototype.origPaintEdgeShape = FilledEdge.prototype.paintEdgeShape;
	FilledEdge.prototype.paintEdgeShape = function(c, pts)
	{
		// Markers modify incoming points array
		var temp = [];
		
		for (var i = 0; i < pts.length; i++)
		{
			temp.push(mxUtils.clone(pts[i]));
		}
		
		// paintEdgeShape resets dashed to false
		var dashed = c.state.dashed;
		var fixDash = c.state.fixDash;
		FilledEdge.prototype.origPaintEdgeShape.apply(this, [c, temp]);

		if (c.state.strokeWidth >= 3)
		{
			var fillClr = mxUtils.getValue(this.style, 'fillColor', null);
			
			if (fillClr != null)
			{
				c.setStrokeColor(fillClr);
				c.setStrokeWidth(c.state.strokeWidth - 2);
				c.setDashed(dashed, fixDash);
				
				FilledEdge.prototype.origPaintEdgeShape.apply(this, [c, pts]);
			}
		}
	};

	// Registers the filledEdge shape
	mxCellRenderer.registerShape('filledEdge', FilledEdge);

	// Tapered arrow shape: a band whose width changes linearly from startWidth
	// at the source to endWidth at the target (before the marker), filled with
	// fillColor (and gradientColor) and outlined with strokeColor
	function TaperedArrowShape()
	{
		mxConnector.call(this);
	};

	mxUtils.extend(TaperedArrowShape, mxConnector);

	TaperedArrowShape.prototype.defaultStartWidth = 12;

	TaperedArrowShape.prototype.defaultEndWidth = 2;

	TaperedArrowShape.prototype.getStartWidth = function()
	{
		return Math.max(0, mxUtils.getNumber(this.style, 'startWidth', this.defaultStartWidth));
	};

	TaperedArrowShape.prototype.getEndWidth = function()
	{
		return Math.max(0, mxUtils.getNumber(this.style, 'endWidth', this.defaultEndWidth));
	};

	TaperedArrowShape.prototype.augmentBoundingBox = function(bbox)
	{
		mxConnector.prototype.augmentBoundingBox.apply(this, arguments);

		// Allows for the band and the markers that are scaled with the width
		bbox.grow(Math.max(this.getStartWidth(), this.getEndWidth()) * this.scale);
	};

	TaperedArrowShape.prototype.paintLine = function(c, pts, rounded)
	{
		if (rounded)
		{
			var arcSize = mxUtils.getValue(this.style, mxConstants.STYLE_ARCSIZE,
				mxConstants.LINE_ARCSIZE) / 2;
			pts = this.getRoundedPoints(pts, arcSize);
		}

		this.paintTaperedLine(c, pts);
	};

	TaperedArrowShape.prototype.paintCurvedLine = function(c, pts)
	{
		this.paintTaperedLine(c, Graph.getCurvePoints(pts, false));
	};

	TaperedArrowShape.prototype.paintBezierLine = function(c, pts)
	{
		this.paintTaperedLine(c, Graph.getCurvePoints(pts, true));
	};

	/**
	 * Returns a fine polyline for the rounded corners that mxShape.addPoints
	 * paints for rounded connectors (quadratic curve through each waypoint,
	 * starting and ending arcSize away from it).
	 */
	TaperedArrowShape.prototype.getRoundedPoints = function(pts, arcSize)
	{
		var n = pts.length;

		if (n < 3 || pts.indexOf(null) >= 0)
		{
			return pts;
		}

		var steps = 8;
		var result = [pts[0]];
		var pt = pts[0];

		for (var i = 1; i < n - 1; i++)
		{
			var tmp = pts[i];
			var dx = pt.x - tmp.x;
			var dy = pt.y - tmp.y;

			if (dx == 0 && dy == 0)
			{
				continue;
			}

			var dist = Math.sqrt(dx * dx + dy * dy);
			var p1 = new mxPoint(tmp.x + dx * Math.min(arcSize, dist / 2) / dist,
				tmp.y + dy * Math.min(arcSize, dist / 2) / dist);
			result.push(p1);

			// Uses next non-overlapping point
			var next = pts[i + 1];

			while (i < n - 2 && Math.round(next.x - tmp.x) == 0 &&
				Math.round(next.y - tmp.y) == 0)
			{
				next = pts[i + 2];
				i++;
			}

			dx = next.x - tmp.x;
			dy = next.y - tmp.y;
			dist = Math.max(1, Math.sqrt(dx * dx + dy * dy));
			var p2 = new mxPoint(tmp.x + dx * Math.min(arcSize, dist / 2) / dist,
				tmp.y + dy * Math.min(arcSize, dist / 2) / dist);

			for (var t = 1; t <= steps; t++)
			{
				var u = t / steps, iu = 1 - u;
				result.push(new mxPoint(
					iu * iu * p1.x + 2 * iu * u * tmp.x + u * u * p2.x,
					iu * iu * p1.y + 2 * iu * u * tmp.y + u * u * p2.y));
			}

			pt = p2;
		}

		result.push(pts[n - 1]);

		return result;
	};

	/**
	 * Returns the point, the unit normal (screen coordinates) and the relative
	 * position (0 at the start, 1 at the end) of the painted center line at a
	 * short distance from its start or end, where the width handles are placed.
	 * Returns null if the shape has not been painted.
	 */
	TaperedArrowShape.prototype.getWidthHandleFrame = function(start)
	{
		var p = this.centerLine;

		if (p == null || p.length < 2 || this.centerLength == null ||
			!(this.centerLength > 0))
		{
			return null;
		}

		var s = this.scale;
		var tr = (this.state != null) ? this.state.view.translate : new mxPoint();
		var total = this.centerLength;
		var a = Math.min(total / 4, 24 / s);
		var n = p.length;
		var remaining = a;
		var q = null;
		var tx = 0, ty = 0;

		for (var i = 0; i < n - 1 && q == null; i++)
		{
			var p0 = (start) ? p[i] : p[n - 1 - i];
			var p1 = (start) ? p[i + 1] : p[n - 2 - i];
			var dx = p1.x - p0.x;
			var dy = p1.y - p0.y;
			var dist = Math.sqrt(dx * dx + dy * dy);

			if (dist > 0 && (dist >= remaining || i == n - 2))
			{
				var f = Math.min(1, remaining / dist);
				q = new mxPoint(p0.x + dx * f, p0.y + dy * f);

				// Tangent in the direction of the edge
				tx = ((start) ? dx : -dx) / dist;
				ty = ((start) ? dy : -dy) / dist;
			}
			else
			{
				remaining -= dist;
			}
		}

		if (q == null)
		{
			return null;
		}

		return {x: (q.x + tr.x) * s, y: (q.y + tr.y) * s, nx: -ty, ny: tx,
			t: (start) ? a / total : 1 - a / total};
	};

	TaperedArrowShape.prototype.paintTaperedLine = function(c, pts)
	{
		this.centerLine = null;
		this.centerLength = null;

		// Removes duplicate points
		var p = [];

		for (var i = 0; i < pts.length; i++)
		{
			if (pts[i] != null && (p.length == 0 ||
				pts[i].x != p[p.length - 1].x ||
				pts[i].y != p[p.length - 1].y))
			{
				p.push(pts[i]);
			}
		}

		if (p.length < 2)
		{
			return;
		}

		// Normals and lengths of the segments
		var normals = [];
		var lengths = [0];

		for (var i = 1; i < p.length; i++)
		{
			var dx = p[i].x - p[i - 1].x;
			var dy = p[i].y - p[i - 1].y;
			var dist = Math.sqrt(dx * dx + dy * dy);
			normals.push(new mxPoint(-dy / dist, dx / dist));
			lengths.push(lengths[i - 1] + dist);
		}

		var total = lengths[lengths.length - 1];

		// Painted center line for the width handles in model units. The
		// coordinates of the canvas include the view translate unless the
		// shape is painted in model units, where viewTranslate is 0.
		var tr = (this.viewTranslate != null) ? this.viewTranslate :
			((this.state != null) ? this.state.view.translate : new mxPoint());
		this.centerLine = [];

		for (var i = 0; i < p.length; i++)
		{
			this.centerLine.push(new mxPoint(p[i].x - tr.x, p[i].y - tr.y));
		}

		this.centerLength = total;

		var sw = this.getStartWidth();
		var ew = this.getEndWidth();
		var left = [];
		var right = [];

		for (var i = 0; i < p.length; i++)
		{
			var w = (sw + (ew - sw) * lengths[i] / total) / 2;
			var n0 = normals[Math.max(0, i - 1)];
			var n1 = normals[Math.min(normals.length - 1, i)];
			var nx = n0.x + n1.x;
			var ny = n0.y + n1.y;
			var nl = Math.sqrt(nx * nx + ny * ny);

			// Mitered offset limited to twice the width for sharp angles
			var cos = (nl == 0) ? 0 : nl / 2;
			var f = w / Math.max(0.5, cos);
			nx = (nl == 0) ? n1.x : nx / nl;
			ny = (nl == 0) ? n1.y : ny / nl;

			left.push(new mxPoint(p[i].x + nx * f, p[i].y + ny * f));
			right.push(new mxPoint(p[i].x - nx * f, p[i].y - ny * f));
		}

		// The inner side of corners and curves with a radius below the
		// half width loops back on itself
		var span = 2 * Math.max(sw, ew);
		left = this.removeLoops(left, lengths, span);
		right = this.removeLoops(right, lengths, span);

		// Adds the band to the current path, which is filled and stroked in
		// paintEdgeShape together with the filled markers
		c.begin();
		c.moveTo(left[0].x, left[0].y);

		for (var i = 1; i < left.length; i++)
		{
			c.lineTo(left[i].x, left[i].y);
		}

		// Heads that are part of the outline are added between the sides
		var endHead = (this.heads != null) ? this.heads[1] : null;
		var startHead = (this.heads != null) ? this.heads[0] : null;

		if (endHead != null)
		{
			c.lineTo(endHead.cl.x, endHead.cl.y);
			c.lineTo(endHead.tip.x, endHead.tip.y);
			c.lineTo(endHead.cr.x, endHead.cr.y);
		}

		for (var i = right.length - 1; i >= 0; i--)
		{
			c.lineTo(right[i].x, right[i].y);
		}

		if (startHead != null)
		{
			c.lineTo(startHead.cr.x, startHead.cr.y);
			c.lineTo(startHead.tip.x, startHead.tip.y);
			c.lineTo(startHead.cl.x, startHead.cl.y);
		}

		c.close();
		this.bandPainted = true;
	};

	/**
	 * Width factors of the heads that are painted as part of the outline of
	 * the band (see mxMarker.createArrow).
	 */
	TaperedArrowShape.prototype.outlineHeads = {'classic': 2, 'block': 2,
		'classicThin': 3, 'blockThin': 3};

	/**
	 * Markers are scaled with the width of the band at their end so that they
	 * are always wider than the band. Filled classic and block heads are
	 * stored in heads and painted as part of the outline of the band, like
	 * the head of flexArrow, and null is returned for them.
	 */
	TaperedArrowShape.prototype.createMarker = function(c, pts, source)
	{
		var result = null;
		var n = pts.length;
		var type = mxUtils.getValue(this.style, (source) ?
			mxConstants.STYLE_STARTARROW : mxConstants.STYLE_ENDARROW);
		var p0 = (source) ? pts[1] : pts[n - 2];
		var pe = (source) ? pts[0] : pts[n - 1];

		if (type != null && p0 != null && pe != null)
		{
			var dx = pe.x - p0.x;
			var dy = pe.y - p0.y;
			var dist = Math.sqrt(dx * dx + dy * dy);

			if (dist > 0)
			{
				var ux = dx / dist;
				var uy = dy / dist;
				var w = (source) ? this.getStartWidth() : this.getEndWidth();
				var wf = (this.isMergedMarker(source)) ? this.outlineHeads[type] : null;
				var size = mxUtils.getNumber(this.style, (source) ? mxConstants.STYLE_STARTSIZE :
					mxConstants.STYLE_ENDSIZE, mxConstants.DEFAULT_MARKERSIZE);

				if (wf != null)
				{
					// Same geometry as mxMarker.createArrow with the half width of
					// the head larger than the half width of the band
					size += w * wf / 2;
					var sw = this.strokewidth;
					var endOffsetX = ux * sw * 1.118;
					var endOffsetY = uy * sw * 1.118;
					var unitX = ux * (size + sw);
					var unitY = uy * (size + sw);
					var tip = new mxPoint(pe.x - endOffsetX, pe.y - endOffsetY);
					var f = (type == mxConstants.ARROW_CLASSIC ||
						type == mxConstants.ARROW_CLASSIC_THIN) ? 3 / 4 : 1;
					pe.x += -unitX * f - endOffsetX;
					pe.y += -unitY * f - endOffsetY;

					var c1 = new mxPoint(tip.x - unitX - unitY / wf, tip.y - unitY + unitX / wf);
					var c2 = new mxPoint(tip.x + unitY / wf - unitX, tip.y - unitY - unitX / wf);

					// Corners on the left and right side of the band (whose direction
					// is reversed at the start)
					this.heads[(source) ? 0 : 1] = (source) ? {cl: c2, tip: tip, cr: c1} :
						{cl: c1, tip: tip, cr: c2};
				}
				else
				{
					var filled = this.style[(source) ? mxConstants.STYLE_STARTFILL :
						mxConstants.STYLE_ENDFILL] != 0;
					result = mxMarker.createMarker(c, this, type, pe, ux, uy,
						size + w, source, this.strokewidth, filled);
				}
			}
		}

		return result;
	};

	/**
	 * Removes the local loops of the given offset polyline by cutting it at
	 * the self-intersections whose distance along the center line (lengths
	 * of the corresponding center points) is at most span, so that crossings
	 * of the edge itself are kept. Loops of at most maxLoopPoints points are
	 * cut, which limits the time for huge widths and many points.
	 */
	TaperedArrowShape.prototype.maxLoopPoints = 1000;

	TaperedArrowShape.prototype.removeLoops = function(pts, lengths, span)
	{
		var n = pts.length;
		var cur = pts[0];
		var result = [cur];
		var i = 0;

		while (i < n - 1)
		{
			var ip = null;
			var j = i + 2;

			while (j < n - 1 && j < i + 2 + this.maxLoopPoints &&
				lengths[j] - lengths[i + 1] <= span)
			{
				j++;
			}

			// Uses the last intersection to remove nested loops
			for (j--; j >= i + 2 && ip == null; j--)
			{
				ip = mxUtils.intersection(cur.x, cur.y, pts[i + 1].x, pts[i + 1].y,
					pts[j].x, pts[j].y, pts[j + 1].x, pts[j + 1].y);
			}

			if (ip != null)
			{
				cur = ip;
				i = j + 1;
			}
			else
			{
				cur = pts[i + 1];
				i++;
			}

			result.push(cur);
		}

		return result;
	};

	/**
	 * Markers that are painted as a single closed path and can be added to
	 * the path of the band.
	 */
	TaperedArrowShape.prototype.mergedMarkers = ['classic', 'classicThin', 'block',
		'blockThin', 'diamond', 'diamondThin', 'doubleBlock', 'box'];

	/**
	 * Returns true if the given marker is added to the path of the band so it
	 * is filled and stroked like the band (including gradients, fill styles
	 * and opacity), as the head of flexArrow.
	 */
	TaperedArrowShape.prototype.isMergedMarker = function(source)
	{
		return mxUtils.indexOf(this.mergedMarkers, mxUtils.getValue(this.style, (source) ?
				mxConstants.STYLE_STARTARROW : mxConstants.STYLE_ENDARROW, null)) >= 0 &&
			mxUtils.getValue(this.style, (source) ? mxConstants.STYLE_STARTFILL :
				mxConstants.STYLE_ENDFILL, 1) != 0 &&
			mxUtils.getValue(this.style, (source) ? mxConstants.STYLE_STARTFILLCOLOR :
				mxConstants.STYLE_ENDFILLCOLOR, null) == null;
	};

	/**
	 * Fills the band with the fill color (or gradient) and strokes its outline
	 * with the stroke color. Filled markers are part of the same path so that
	 * gradients and fill styles continue into the marker.
	 */
	TaperedArrowShape.prototype.paintEdgeShape = function(c, pts)
	{
		this.heads = [null, null];
		var sourceMarker = this.createMarker(c, pts, true);
		var targetMarker = this.createMarker(c, pts, false);
		var merged = [];
		var separate = [];

		if (sourceMarker != null)
		{
			((this.isMergedMarker(true)) ? merged : separate).push(
				{paint: sourceMarker, source: true});
		}

		if (targetMarker != null)
		{
			((this.isMergedMarker(false)) ? merged : separate).push(
				{paint: targetMarker, source: false});
		}

		// Makes the filled area clickable
		var prev = c.pointerEventsValue;
		c.pointerEventsValue = 'all';
		this.bandPainted = false;
		mxPolyline.prototype.paintEdgeShape.apply(this, arguments);
		c.pointerEventsValue = 'all';

		if (merged.length > 0)
		{
			if (!this.bandPainted)
			{
				c.begin();
				this.bandPainted = true;
			}

			// Collects the paths of the markers in the current path
			var begin = c.begin;
			var fill = c.fill;
			var stroke = c.stroke;
			var fillAndStroke = c.fillAndStroke;
			var nop = function() {};
			c.begin = nop;
			c.fill = nop;
			c.stroke = nop;
			c.fillAndStroke = nop;

			try
			{
				for (var i = 0; i < merged.length; i++)
				{
					merged[i].paint();
				}
			}
			finally
			{
				c.begin = begin;
				c.fill = fill;
				c.stroke = stroke;
				c.fillAndStroke = fillAndStroke;
			}
		}

		// Outlines (selection border and the preview of the edge handler)
		// replace fillAndStroke with stroke
		if (this.bandPainted)
		{
			c.fillAndStroke();
		}

		c.pointerEventsValue = prev;

		// Other markers use the fill color of the band without gradient
		if (separate.length > 0)
		{
			c.setShadow(false);
			c.setDashed(false);

			for (var i = 0; i < separate.length; i++)
			{
				c.setFillColor(mxUtils.getValue(this.style, (separate[i].source) ?
					mxConstants.STYLE_STARTFILLCOLOR : mxConstants.STYLE_ENDFILLCOLOR,
					this.fill));
				separate[i].paint();
			}
		}
	};

	// Registers the tapered arrow shape
	mxCellRenderer.registerShape('taperedArrow', TaperedArrowShape);

	// Pipe shape
	function PipeShape()
	{
		mxConnector.call(this);
	};
	
	mxUtils.extend(PipeShape, mxConnector);
	
	PipeShape.prototype.defaultWidth = 4;

	PipeShape.prototype.getEdgeWidth = function()
	{
		return  Math.max(0, mxUtils.getNumber(this.style, 'width', this.defaultWidth));
	};

	PipeShape.prototype.getFlowAnimationPath = function()
	{
		// The second line stroke (inner pipe) only exists when a fillColor
		// is set - fall back to the casing stroke for hollow pipes.
		return mxShape.prototype.getFlowAnimationPath.call(this, 2) ||
			mxShape.prototype.getFlowAnimationPath.call(this);
	};

	PipeShape.prototype.origPaintEdgeShape = PipeShape.prototype.paintEdgeShape;
	PipeShape.prototype.paintEdgeShape = function(c, pts)
	{
		// Markers modify incoming points array
		var temp = [];
		
		for (var i = 0; i < pts.length; i++)
		{
			temp.push(mxUtils.clone(pts[i]));
		}
		
		// paintEdgeShape resets dashed to false
		var dashed = c.state.dashed;
		var fixDash = c.state.fixDash;
		var width = this.getEdgeWidth();
		c.setStrokeWidth(width + 2 * this.strokewidth);
		c.setDashed(false);

		PipeShape.prototype.origPaintEdgeShape.apply(this, [c, temp]);

		var fillClr = mxUtils.getValue(this.style, 'fillColor', null);
		
		if (fillClr != null)
		{
			c.setStrokeWidth(width);
			c.setStrokeColor(fillClr);
			c.setDashed(dashed, fixDash);
			
			PipeShape.prototype.origPaintEdgeShape.apply(this, [c, pts]);
		}
	};
	
	// Registers the pipe shape
	mxCellRenderer.registerShape('pipe', PipeShape);

	// Zigzag/Wave vertex shape
	// size = half-wavelength in absolute graph units (controls tooth spacing)
	// Height of shape sets amplitude. Rounded toggle switches zigzag/wave.
	// Width adds/removes teeth without changing tooth size.
	function ZigzagShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(ZigzagShape, mxRectangleShape);

	ZigzagShape.prototype.size = 10;

	// Maximum number of full segments
	ZigzagShape.prototype.maxSegments = 10000;

	ZigzagShape.prototype.isRoundable = function()
	{
		return true;
	};

	ZigzagShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		c.translate(x, y);

		// Background fill
		var fillClr = mxUtils.getValue(this.style, mxConstants.STYLE_FILLCOLOR, null);

		if (fillClr != null && fillClr != mxConstants.NONE)
		{
			c.setStrokeColor('none');
			c.begin();
			c.rect(0, 0, w, h);
			c.fillAndStroke();
			c.setStrokeColor(this.stroke);
		}

		var size = Math.max(5, parseFloat(
			mxUtils.getValue(this.style, 'size', this.size)));
		var centerY = h / 2;

		// Inset peaks so stroke stays within bounds
		// Zigzag needs more margin due to miter joins at sharp peaks
		var sw = this.strokewidth;
		var inset = this.isRounded ? sw / 2 : sw;
		var topY = inset;
		var bottomY = h - inset;

		// Number of full peak-to-peak segments, adjusted to fit width and limited for huge widths
		var numFull = Math.min(Math.max(1, Math.round(w / size) - 1), this.maxSegments);
		var halfWave = w / (numFull + 1);
		// End segments are half-width so angle matches middle segments
		var halfEnd = halfWave / 2;

		c.begin();
		c.moveTo(0, centerY);

		if (this.isRounded)
		{
			var k = 0.4;

			// Start half-segment: (0, centerY) to (halfEnd, topY)
			c.curveTo(
				k * halfEnd, centerY - (centerY - topY) * k,
				(1 - k) * halfEnd, topY,
				halfEnd, topY);

			// Full peak-to-peak segments
			for (var j = 0; j < numFull; j++)
			{
				var sx = halfEnd + j * halfWave;
				var ex = sx + halfWave;
				var sy = (j % 2 == 0) ? topY : bottomY;
				var ey = (j % 2 == 0) ? bottomY : topY;

				c.curveTo(
					sx + k * halfWave, sy,
					ex - k * halfWave, ey,
					ex, ey);
			}

			// End half-segment: last peak to (w, centerY)
			var lastX = halfEnd + numFull * halfWave;
			var lastY = (numFull % 2 == 0) ? topY : bottomY;
			var dirSign = (lastY == topY) ? 1 : -1;

			c.curveTo(
				lastX + k * halfEnd, lastY,
				w - k * halfEnd, centerY - dirSign * (centerY - topY) * k,
				w, centerY);
		}
		else
		{
			// Start half-segment
			c.lineTo(halfEnd, topY);

			// Full peak-to-peak segments
			for (var j = 0; j < numFull; j++)
			{
				var ex = halfEnd + (j + 1) * halfWave;
				var ey = (j % 2 == 0) ? bottomY : topY;
				c.lineTo(ex, ey);
			}

			// End half-segment
			c.lineTo(w, centerY);
		}

		c.stroke();

		if (this.glass && !this.outline && this.fill != null && this.fill != mxConstants.NONE)
		{
			c.setShadow(false);
			this.paintGlassEffect(c, 0, 0, w, h, 0);
		}
	};

	mxCellRenderer.registerShape('zigzag', ZigzagShape);

	// Implements custom colors for shapes
	if (typeof StyleFormatPanel !== 'undefined')
	{
		(function()
		{
			var styleFormatPanelGetCustomColors = StyleFormatPanel.prototype.getCustomColors;
			
			StyleFormatPanel.prototype.getCustomColors = function()
			{
				var ss = this.editorUi.getSelectionState();
				var result = styleFormatPanelGetCustomColors.apply(this, arguments);
				
				if (ss.style.shape == 'umlFrame')
				{
					result.push({title: mxResources.get('laneColor'),
						key: 'swimlaneFillColor',
						defaultValue: 'default'});
				}
				
				return result;
			};
		})();
	}
	
	// Registers and defines the custom marker
	mxMarker.addMarker('dash', function(c, shape, type, pe, unitX, unitY, size, source, sw, filled)
	{
		var nx = unitX * (size + sw + 1);
		var ny = unitY * (size + sw + 1);

		return function()
		{
			c.begin();
			c.moveTo(pe.x - nx / 2 - ny / 2, pe.y - ny / 2 + nx / 2);
			c.lineTo(pe.x + ny / 2 - 3 * nx / 2, pe.y - 3 * ny / 2 - nx / 2);
			c.stroke();
		};
	});

	// Registers and defines the custom marker
	mxMarker.addMarker('box', function(c, shape, type, pe, unitX, unitY, size, source, sw, filled)
	{
		var nx = unitX * (size + sw + 1);
		var ny = unitY * (size + sw + 1);
		var px = pe.x + nx / 2;
		var py = pe.y + ny / 2;
		
		pe.x -= nx;
		pe.y -= ny;

		return function()
		{
			c.begin();
			c.moveTo(px - nx / 2 - ny / 2, py - ny / 2 + nx / 2);
			c.lineTo(px - nx / 2 + ny / 2, py - ny / 2 - nx / 2);
			c.lineTo(px + ny / 2 - 3 * nx / 2, py - 3 * ny / 2 - nx / 2);
			c.lineTo(px - ny / 2 - 3 * nx / 2, py - 3 * ny / 2 + nx / 2);
			c.close();
			
			if (filled)
			{
				c.fillAndStroke();
			}
			else
			{
				c.stroke();
			}
		};
	});
	
	// Registers and defines the custom marker
	mxMarker.addMarker('cross', function(c, shape, type, pe, unitX, unitY, size, source, sw, filled)
	{
		var nx = unitX * (size + sw + 1);
		var ny = unitY * (size + sw + 1);

		return function()
		{
			c.begin();
			c.moveTo(pe.x - nx / 2 - ny / 2, pe.y - ny / 2 + nx / 2);
			c.lineTo(pe.x + ny / 2 - 3 * nx / 2, pe.y - 3 * ny / 2 - nx / 2);
			c.moveTo(pe.x - nx / 2 + ny / 2, pe.y - ny / 2 - nx / 2);
			c.lineTo(pe.x - ny / 2 - 3 * nx / 2, pe.y - 3 * ny / 2 + nx / 2);
			c.stroke();
		};
	});
	
	function circleMarker(c, shape, type, pe, unitX, unitY, size, source, sw, filled)
	{
		var a = size / 2;
		var size = size + sw;

		var pt = pe.clone();
		
		pe.x -= unitX * (2 * size + sw);
		pe.y -= unitY * (2 * size + sw);
		
		unitX = unitX * (size + sw);
		unitY = unitY * (size + sw);

		return function()
		{
			c.ellipse(pt.x - unitX - size, pt.y - unitY - size, 2 * size, 2 * size);
			
			if (filled)
			{
				c.fillAndStroke();
			}
			else
			{
				c.stroke();
			}
		};
	};
	
	mxMarker.addMarker('circle', circleMarker);
	mxMarker.addMarker('circlePlus', function(c, shape, type, pe, unitX, unitY, size, source, sw, filled)
	{
		var pt = pe.clone();
		var fn = circleMarker.apply(this, arguments);
		var nx = unitX * (size + 2 * sw); // (size + sw + 1);
		var ny = unitY * (size + 2 * sw); //(size + sw + 1);

		return function()
		{
			fn.apply(this, arguments);

			c.begin();
			c.moveTo(pt.x - unitX * (sw), pt.y - unitY * (sw));
			c.lineTo(pt.x - 2 * nx + unitX * (sw), pt.y - 2 * ny + unitY * (sw));
			c.moveTo(pt.x - nx - ny + unitY * sw, pt.y - ny + nx - unitX * sw);
			c.lineTo(pt.x + ny - nx - unitY * sw, pt.y - ny - nx + unitX * sw);
			c.stroke();
		};
	});
	
	// Registers and defines the custom marker
	mxMarker.addMarker('halfCircle', function(c, shape, type, pe, unitX, unitY, size, source, sw, filled)
	{
		var nx = unitX * (size + sw + 1);
		var ny = unitY * (size + sw + 1);
		var pt = pe.clone();
		
		pe.x -= nx;
		pe.y -= ny;

		return function()
		{
			c.begin();
			c.moveTo(pt.x - ny, pt.y + nx);
			c.quadTo(pe.x - ny, pe.y + nx, pe.x, pe.y);
			c.quadTo(pe.x + ny, pe.y - nx, pt.x + ny, pt.y - nx);
			c.stroke();
		};
	});

	mxMarker.addMarker('async', function(c, shape, type, pe, unitX, unitY, size, source, sw, filled)
	{
		// The angle of the forward facing arrow sides against the x axis is
		// 26.565 degrees, 1/sin(26.565) = 2.236 / 2 = 1.118 ( / 2 allows for
		// only half the strokewidth is processed ).
		var endOffsetX = unitX * sw * 1.118;
		var endOffsetY = unitY * sw * 1.118;
		
		unitX = unitX * (size + sw);
		unitY = unitY * (size + sw);

		var pt = pe.clone();
		pt.x -= endOffsetX;
		pt.y -= endOffsetY;
		
		var f = 1;
		pe.x += -unitX * f - endOffsetX;
		pe.y += -unitY * f - endOffsetY;
		
		return function()
		{
			c.begin();
			c.moveTo(pt.x, pt.y);
			
			if (source)
			{
				c.lineTo(pt.x - unitX - unitY / 2, pt.y - unitY + unitX / 2);
			}
			else
			{
				c.lineTo(pt.x + unitY / 2 - unitX, pt.y - unitY - unitX / 2);
			}
			
			c.lineTo(pt.x - unitX, pt.y - unitY);
			c.close();

			if (filled)
			{
				c.fillAndStroke();
			}
			else
			{
				c.stroke();
			}
		};
	});
	
	function createOpenAsyncArrow(widthFactor)
	{
		widthFactor = (widthFactor != null) ? widthFactor : 2;
		
		return function(c, shape, type, pe, unitX, unitY, size, source, sw, filled)
		{
			unitX = unitX * (size + sw);
			unitY = unitY * (size + sw);
			
			var pt = pe.clone();

			return function()
			{
				c.begin();
				c.moveTo(pt.x, pt.y);
				
				if (source)
				{
					c.lineTo(pt.x - unitX - unitY / widthFactor, pt.y - unitY + unitX / widthFactor);
				}
				else
				{
					c.lineTo(pt.x + unitY / widthFactor - unitX, pt.y - unitY - unitX / widthFactor);
				}
				
				c.stroke();
			};
		}
	};
	
	mxMarker.addMarker('openAsync', createOpenAsyncArrow(2));

	// Mermaid class-diagram relation markers. The upstream mermaid markers
	// are 17 units long and 12 wide (extension triangle path
	// `M 1,7 L18,13 V 1`, composition/aggregation diamond
	// `M 18,7 L9,13 L1,7 L9,1`) — a 17:6 length to half-width ratio that
	// no stock marker matches (block/diamond are 1:1, diamondThin 1.7:1).
	// Both scale with Size, so endSize=17 reproduces mermaid's dimensions
	// exactly. The tip sits on the raw edge endpoint (no strokewidth
	// pull-back) so the marker touches the node border like mermaid's
	// refX=1 marker anchoring does.
	function createMermaidTriangle()
	{
		var wf = 17 / 6;

		return function(c, shape, type, pe, unitX, unitY, size, source, sw, filled)
		{
			unitX = unitX * (size + sw);
			unitY = unitY * (size + sw);

			var pt = pe.clone();
			pe.x -= unitX;
			pe.y -= unitY;

			return function()
			{
				c.begin();
				c.moveTo(pt.x, pt.y);
				c.lineTo(pt.x - unitX - unitY / wf, pt.y - unitY + unitX / wf);
				c.lineTo(pt.x - unitX + unitY / wf, pt.y - unitY - unitX / wf);
				c.close();

				if (filled)
				{
					c.fillAndStroke();
				}
				else
				{
					c.stroke();
				}
			};
		};
	};

	mxMarker.addMarker('mermaidExtension', createMermaidTriangle());

	mxMarker.addMarker('mermaidDiamond', function(c, shape, type, pe, unitX, unitY, size, source, sw, filled)
	{
		var wf = 17 / 6;

		unitX = unitX * (size + sw);
		unitY = unitY * (size + sw);

		var pt = pe.clone();
		pe.x -= unitX;
		pe.y -= unitY;

		return function()
		{
			c.begin();
			c.moveTo(pt.x, pt.y);
			c.lineTo(pt.x - unitX / 2 - unitY / wf, pt.y - unitY / 2 + unitX / wf);
			c.lineTo(pt.x - unitX, pt.y - unitY);
			c.lineTo(pt.x - unitX / 2 + unitY / wf, pt.y - unitY / 2 - unitX / wf);
			c.close();

			if (filled)
			{
				c.fillAndStroke();
			}
			else
			{
				c.stroke();
			}
		};
	});

	function arrow(canvas, shape, type, pe, unitX, unitY, size, source, sw, filled)
	{
		// The angle of the forward facing arrow sides against the x axis is
		// 26.565 degrees, 1/sin(26.565) = 2.236 / 2 = 1.118 ( / 2 allows for
		// only half the strokewidth is processed ).
		var endOffsetX = unitX * sw * 1.118;
		var endOffsetY = unitY * sw * 1.118;
		
		unitX = unitX * (size + sw);
		unitY = unitY * (size + sw);

		var pt = pe.clone();
		pt.x -= endOffsetX;
		pt.y -= endOffsetY;
		
		var f = (type != mxConstants.ARROW_CLASSIC && type != mxConstants.ARROW_CLASSIC_THIN) ? 1 : 3 / 4;
		pe.x += -unitX * f - endOffsetX;
		pe.y += -unitY * f - endOffsetY;
		
		return function()
		{
			canvas.begin();
			canvas.moveTo(pt.x, pt.y);
			canvas.lineTo(pt.x - unitX - unitY / widthFactor, pt.y - unitY + unitX / widthFactor);
		
			if (type == mxConstants.ARROW_CLASSIC || type == mxConstants.ARROW_CLASSIC_THIN)
			{
				canvas.lineTo(pt.x - unitX * 3 / 4, pt.y - unitY * 3 / 4);
			}
		
			canvas.lineTo(pt.x + unitY / widthFactor - unitX, pt.y - unitY - unitX / widthFactor);
			canvas.close();

			if (filled)
			{
				canvas.fillAndStroke();
			}
			else
			{
				canvas.stroke();
			}
		};
	}
	
	// CurvedTextShape - renders cell label along a curved path
	function CurvedTextShape()
	{
		mxRectangleShape.call(this);
	};

	mxUtils.extend(CurvedTextShape, mxRectangleShape);

	CurvedTextShape.prototype.arcStartY = 25;
	CurvedTextShape.prototype.arcMidY = -25;
	CurvedTextShape.prototype.arcEndY = 25;

	CurvedTextShape.prototype.paintForeground = function(c, x, y, w, h)
	{
		mxRectangleShape.prototype.paintForeground.apply(this, arguments);

		if (this.state == null)
		{
			return;
		}

		var graph = this.state.view.graph;

		// Hide curved text while editing
		if (graph.cellEditor != null &&
			graph.cellEditor.editingCell == this.state.cell)
		{
			return;
		}

		var label = graph.convertValueToString(this.state.cell);

		if (label == null || label.length == 0)
		{
			return;
		}

		var startY = parseFloat(mxUtils.getValue(this.style,
			'arcStartY', this.arcStartY));
		var midYOffset = parseFloat(mxUtils.getValue(this.style,
			'arcMidY', this.arcMidY));
		var endY = parseFloat(mxUtils.getValue(this.style,
			'arcEndY', this.arcEndY));
		var curveType = mxUtils.getValue(this.style, 'curveType', 'round');

		// SVG textPath rendering (requires mxSvgCanvas2D)
		if (c.root != null && typeof c.getBaseUrl === 'function')
		{
			// Remove previous custom group from prior repaint
			if (this._curvedTextGroup != null && this._curvedTextGroup.parentNode != null)
			{
				this._curvedTextGroup.parentNode.removeChild(this._curvedTextGroup);
			}

			this._curvedTextGroup = null;

			c.translate(x, y);
			var s = c.state;

			var fontSize = parseFloat(mxUtils.getValue(this.style,
				mxConstants.STYLE_FONTSIZE, mxConstants.DEFAULT_FONTSIZE));

			// Inset path by half font size to keep text inside bounds
			var inset = fontSize / 2;

			// Natural curve geometry (independent of cell height)
			var chordMidY = (startY + endY) / 2;

			// Clamp mid symmetrically: at least the default range,
			// minor increase when height allows in both directions
			var defaultMid = Math.abs(CurvedTextShape.prototype.arcMidY);
			var maxMid = Math.max(defaultMid,
				Math.min(chordMidY, h - chordMidY));
			midYOffset = Math.max(-maxMid, Math.min(maxMid, midYOffset));

			var naturalMidY = chordMidY + midYOffset;

			// Curve's natural bounding box
			var curveTopY = Math.min(startY, endY, naturalMidY);
			var curveBottomY = Math.max(startY, endY, naturalMidY);
			var curveNaturalHeight = curveBottomY - curveTopY;

			// Vertical alignment positions curve within cell
			var verticalAlign = mxUtils.getValue(this.style,
				mxConstants.STYLE_VERTICAL_ALIGN, mxConstants.ALIGN_MIDDLE);
			var padding = inset;
			var yOffset;

			if (verticalAlign == mxConstants.ALIGN_TOP)
			{
				yOffset = padding - curveTopY;
			}
			else if (verticalAlign == mxConstants.ALIGN_BOTTOM)
			{
				yOffset = (h - padding) - curveBottomY;
			}
			else // middle
			{
				yOffset = (h - curveNaturalHeight) / 2 - curveTopY;
			}

			// Store for handle synchronization
			this._curveYOffset = yOffset;

			// Control points with vertical offset (NOT clamped - curve
			// shape is independent of cell height)
			var lx0 = inset;
			var ly0 = startY + yOffset;
			var lx2 = w - inset;
			var ly2 = endY + yOffset;
			var lx1 = (lx0 + lx2) / 2;
			var ly1 = naturalMidY + yOffset;



			// Convert to screen coordinates
			var sx0 = (lx0 + s.dx) * s.scale;
			var sy0 = (ly0 + s.dy) * s.scale;
			var sx1 = (lx1 + s.dx) * s.scale;
			var sy1 = (ly1 + s.dy) * s.scale;
			var sx2 = (lx2 + s.dx) * s.scale;
			var sy2 = (ly2 + s.dy) * s.scale;

			var pathD;
			var pathLen;

			if (curveType == 'round')
			{
				// Circular arc mode
				var chord = Math.sqrt((sx2 - sx0) * (sx2 - sx0) + (sy2 - sy0) * (sy2 - sy0));
				// Sagitta: perpendicular distance from chord midpoint to arc
				var chordMidX = (sx0 + sx2) / 2;
				var chordMidY = (sy0 + sy2) / 2;
				var sag = Math.sqrt((sx1 - chordMidX) * (sx1 - chordMidX) +
					(sy1 - chordMidY) * (sy1 - chordMidY));

				if (sag < 0.5)
				{
					// Nearly straight - use a line
					pathD = 'M ' + c.format(sx0) + ' ' + c.format(sy0) +
						' L ' + c.format(sx2) + ' ' + c.format(sy2);
					pathLen = chord;
				}
				else
				{
					var halfChord = chord / 2;
					var radius = (halfChord * halfChord) / (2 * sag) + sag / 2;

					// Sweep direction: arc must curve toward the control point
					// Use cross product of chord vector and control offset to determine side
					var cdx = sx2 - sx0, cdy = sy2 - sy0;
					var pdx = sx1 - sx0, pdy = sy1 - sy0;
					var cross = cdx * pdy - cdy * pdx;
					var sweep = (cross > 0) ? 0 : 1;

					// When sagitta exceeds half-chord, the arc spans > 180°
					// and we need the major arc (large-arc-flag=1)
					var largeArc = (sag > halfChord) ? 1 : 0;

					pathD = 'M ' + c.format(sx0) + ' ' + c.format(sy0) +
						' A ' + c.format(radius) + ' ' + c.format(radius) +
						' 0 ' + largeArc + ' ' + sweep +
						' ' + c.format(sx2) + ' ' + c.format(sy2);

					// Arc length: R * theta
					var sinVal = Math.min(1, halfChord / radius);
					var theta = 2 * Math.asin(sinVal);

					if (largeArc)
					{
						theta = 2 * Math.PI - theta;
					}

					pathLen = radius * theta;
				}
			}
			else
			{
				// Quadratic Bezier mode
				pathD = 'M ' + c.format(sx0) + ' ' + c.format(sy0) +
					' Q ' + c.format(sx1) + ' ' + c.format(sy1) +
					' ' + c.format(sx2) + ' ' + c.format(sy2);

				var dx01 = sx1 - sx0, dy01 = sy1 - sy0;
				var dx12 = sx2 - sx1, dy12 = sy2 - sy1;
				var dx02 = sx2 - sx0, dy02 = sy2 - sy0;
				pathLen = (Math.sqrt(dx01 * dx01 + dy01 * dy01) +
					Math.sqrt(dx12 * dx12 + dy12 * dy12) +
					Math.sqrt(dx02 * dx02 + dy02 * dy02)) / 2;
			}

			// Unique path ID (use object identity to avoid collisions across graphs)
			var pathId = (c.idPrefix || '') + 'ctp-' + mxObjectIdentity.get(this);
			var useBaseUrl = !mxClient.IS_CHROMEAPP && c.root.ownerDocument == document;
			var base = useBaseUrl ? c.getBaseUrl().replace(/([\(\)])/g, '\\$1') : '';

			// Create group with rotation/flip transform
			var group = c.createElement('g');
			var tr = s.transform || '';

			if (tr.length > 0)
			{
				group.setAttribute('transform', tr);
			}

			if (s.alpha < 1)
			{
				group.setAttribute('opacity', s.alpha);
			}

			// Path definition in local defs
			var defs = c.createElement('defs');
			var path = c.createElement('path');
			path.setAttribute('id', pathId);
			path.setAttribute('d', pathD);
			defs.appendChild(path);
			group.appendChild(defs);

			// Text element
			var text = c.createElement('text');
			var fontFamily = mxUtils.getValue(this.style,
				mxConstants.STYLE_FONTFAMILY, mxConstants.DEFAULT_FONTFAMILY);
			var fontColor = mxUtils.getValue(this.style,
				mxConstants.STYLE_FONTCOLOR, '#000000');
			var fontStyle = mxUtils.getValue(this.style,
				mxConstants.STYLE_FONTSTYLE, 0);

			text.setAttribute('font-size', (fontSize * s.scale) + 'px');
			text.setAttribute('font-family', mxUtils.parseCssFontFamily(fontFamily));

			// Ignores colors that load resources (see mxAbstractCanvas2D.setFontColor)
			text.setAttribute('fill', (mxUtils.hasResourceReference(fontColor)) ?
				'#000000' : fontColor);

			if ((fontStyle & mxConstants.FONT_BOLD) == mxConstants.FONT_BOLD)
			{
				text.setAttribute('font-weight', 'bold');
			}

			if ((fontStyle & mxConstants.FONT_ITALIC) == mxConstants.FONT_ITALIC)
			{
				text.setAttribute('font-style', 'italic');
			}

			var txtDecor = [];

			if ((fontStyle & mxConstants.FONT_UNDERLINE) == mxConstants.FONT_UNDERLINE)
			{
				txtDecor.push('underline');
			}

			if ((fontStyle & mxConstants.FONT_STRIKETHROUGH) == mxConstants.FONT_STRIKETHROUGH)
			{
				txtDecor.push('line-through');
			}

			if (txtDecor.length > 0)
			{
				text.setAttribute('text-decoration', txtDecor.join(' '));

				if ((fontStyle & mxConstants.FONT_UNDERLINE_DOTTED) == mxConstants.FONT_UNDERLINE_DOTTED)
				{
					text.style.textDecorationStyle = 'dotted';
				}
			}

			// Alignment
			var align = mxUtils.getValue(this.style,
				mxConstants.STYLE_ALIGN, mxConstants.ALIGN_CENTER);
			var anchor = 'middle';
			var offset = '50%';

			if (align == mxConstants.ALIGN_LEFT)
			{
				anchor = 'start';
				offset = '0%';
			}
			else if (align == mxConstants.ALIGN_RIGHT)
			{
				anchor = 'end';
				offset = '100%';
			}

			text.setAttribute('text-anchor', anchor);
			text.setAttribute('dominant-baseline', 'central');

			// textPath element
			var textPath = c.createElement('textPath');
			textPath.setAttribute('startOffset', offset);

			var hrefVal = (useBaseUrl ? base : '') + '#' + pathId;
			textPath.setAttribute('href', hrefVal);

			if (useBaseUrl)
			{
				textPath.setAttributeNS('http://www.w3.org/1999/xlink',
					'xlink:href', hrefVal);
			}

			// Always set textLength so spacing adjusts smoothly with path length
			textPath.setAttribute('textLength', pathLen);
			textPath.setAttribute('lengthAdjust', 'spacing');

			mxUtils.write(textPath, label);
			text.appendChild(textPath);
			group.appendChild(text);
			c.root.appendChild(group);
			this._curvedTextGroup = group;
		}
		else
		{
			// Fallback for non-SVG canvas: render as plain centered text
			c.text(x + w / 2, y + h / 2, 0, 0, label, mxConstants.ALIGN_CENTER,
				mxConstants.ALIGN_MIDDLE, false, '', null, false, 0);
		}
	};

	CurvedTextShape.prototype.destroy = function()
	{
		if (this._curvedTextGroup != null && this._curvedTextGroup.parentNode != null)
		{
			this._curvedTextGroup.parentNode.removeChild(this._curvedTextGroup);
		}

		this._curvedTextGroup = null;
		mxRectangleShape.prototype.destroy.apply(this, arguments);
	};

	mxCellRenderer.registerShape('curvedText', CurvedTextShape);

	// Gitgraph commit tag shape — a paper-tag silhouette with a pointed
	// left tab and a pierce-hole circle, matching upstream mermaid's
	// tag-label-bkg polygon. Params:
	//   tabSize    — horizontal extent of the pointed tab (default 8)
	//   tabInset   — height of the flat tip of the tab (default 4)
	//   holeSize   — radius of the pierce hole (default 1.5)
	//   holeColor  — fill color of the pierce hole (default #333)
	function GitTagShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(GitTagShape, mxActor);

	GitTagShape.prototype.tabSize = 8;
	GitTagShape.prototype.tabInset = 4;
	GitTagShape.prototype.holeSize = 1.0;

	GitTagShape.prototype.isRoundable = function()
	{
		return false;
	};

	GitTagShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var tabSize = Math.max(0, Math.min(w,
			parseFloat(mxUtils.getValue(this.style, 'tabSize', this.tabSize))));
		var tabInset = Math.max(0, Math.min(h,
			parseFloat(mxUtils.getValue(this.style, 'tabInset', this.tabInset))));
		var tabY1 = (h - tabInset) / 2;
		var tabY2 = tabY1 + tabInset;

		c.moveTo(0, tabY1);
		c.lineTo(0, tabY2);
		c.lineTo(tabSize, h);
		c.lineTo(w, h);
		c.lineTo(w, 0);
		c.lineTo(tabSize, 0);
		c.close();
		c.end();
	};

	// mxActor's paintVertexShape applies c.translate(x, y) then calls
	// redrawPath + fillAndStroke, and does not invoke paintForeground. So
	// we override paintVertexShape to call super and then draw the hole in
	// the same translated frame (local coords starting at 0, 0).
	GitTagShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		mxActor.prototype.paintVertexShape.apply(this, arguments);

		var holeSize = Math.max(0,
			parseFloat(mxUtils.getValue(this.style, 'holeSize', this.holeSize)));

		if (holeSize <= 0)
		{
			return;
		}

		var tabSize = parseFloat(mxUtils.getValue(this.style, 'tabSize', this.tabSize));
		var holeColor = mxUtils.getValue(this.style, 'holeColor',
			mxUtils.getValue(this.style, mxConstants.STYLE_FONTCOLOR, '#333333'));

		c.setFillColor(holeColor);
		c.setStrokeColor(holeColor);
		c.begin();
		c.ellipse(tabSize / 2 - holeSize, h / 2 - holeSize, holeSize * 2, holeSize * 2);
		c.fillAndStroke();
	};

	GitTagShape.prototype.getLabelBounds = function(rect)
	{
		// Label lives in the body (to the right of the tab), not the tab.
		var tabSize = parseFloat(mxUtils.getValue(this.style, 'tabSize', this.tabSize)) * this.scale;
		return new mxRectangle(rect.x + tabSize, rect.y, rect.width - tabSize, rect.height);
	};

	mxCellRenderer.registerShape('gitTag', GitTagShape);

	// Gitgraph merge-commit shape — outer branch-colored circle with an
	// inner lavender circle, rendered as a single cell (no group/children).
	function GitMergeCommitShape()
	{
		mxShape.call(this);
	};

	mxUtils.extend(GitMergeCommitShape, mxShape);

	GitMergeCommitShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		var innerColor = mxUtils.getValue(this.style, 'innerColor', '#ECECFF');

		c.translate(x, y);

		c.ellipse(0, 0, w, h);
		c.fillAndStroke();

		var innerD = Math.min(w, h) * 0.6;
		var ix = (w - innerD) / 2;
		var iy = (h - innerD) / 2;

		c.setFillColor(innerColor);
		c.setStrokeColor(innerColor);
		c.ellipse(ix, iy, innerD, innerD);
		c.fillAndStroke();
	};

	mxCellRenderer.registerShape('gitMergeCommit', GitMergeCommitShape);

	// Gitgraph cherry-pick shape — dark circle with two white "eye"
	// circles and two white stem lines forming an inverted V, matching
	// upstream mermaid's cherry-pick bullet.
	function GitCherryPickShape()
	{
		mxShape.call(this);
	};

	mxUtils.extend(GitCherryPickShape, mxShape);

	GitCherryPickShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		var featureColor = mxUtils.getValue(this.style, 'featureColor', '#fff');

		c.translate(x, y);

		var cx = w / 2;
		var cy = h / 2;
		var s = Math.min(w, h) / 20;

		c.ellipse(0, 0, w, h);
		c.fillAndStroke();

		c.setFillColor(featureColor);
		c.setStrokeColor(featureColor);
		c.setStrokeWidth(0);

		var eyeR = 2.75 * s;

		c.ellipse(cx - 3 * s - eyeR, cy + 2 * s - eyeR, eyeR * 2, eyeR * 2);
		c.fillAndStroke();
		c.ellipse(cx + 3 * s - eyeR, cy + 2 * s - eyeR, eyeR * 2, eyeR * 2);
		c.fillAndStroke();

		c.setStrokeWidth(1 * s);
		c.begin();
		c.moveTo(cx + 3 * s, cy + 1 * s);
		c.lineTo(cx, cy - 5 * s);
		c.stroke();
		c.begin();
		c.moveTo(cx - 3 * s, cy + 1 * s);
		c.lineTo(cx, cy - 5 * s);
		c.stroke();
	};

	mxCellRenderer.registerShape('gitCherryPick', GitCherryPickShape);

	// Mermaid mindmap bang shape: starburst silhouette used for `id))label((`
	// nodes. Drawn as a sequence of elliptical arcs forming 4 scallops on
	// top, 3 on each side and 4 on bottom — direct port of mermaid's
	// `bang.ts` shape (chunk-C7LX3TON.mjs). Mermaid's path occupies
	// `1.25*W x ~1.30*H` outside its design (W,H), so we scale the
	// drawio cell down to 80% and offset M to leave room for the
	// outermost spike tips against the cell bounds.
	function MindmapBangShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(MindmapBangShape, mxActor);

	MindmapBangShape.prototype.isRoundable = function()
	{
		return false;
	};

	MindmapBangShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		// Path natural bbox = 1.25*W wide × 1.25*H tall (corner spikes
		// extend 0.10–0.15 in each direction). To fit the cell rect,
		// cap design dims at 0.8 of cell and offset M by `0.10*W` /
		// `0.10*H` so the outermost spike tips touch the cell edges
		// without clipping.
		var W = w * 0.8;
		var H = h * 0.8;
		var r = W * 0.15;
		var r80 = r * 0.8;
		var ox = W * 0.10;
		var oy = H * 0.10;

		// Start point — top-left of the design rectangle.
		var px = ox;
		var py = oy;
		c.moveTo(px, py);

		// Top: 4 arcs left→right; corners spike up by 0.1*H.
		px += W * 0.25; py += -H * 0.10; c.arcTo(r, r, 0, 0, 0, px, py);
		px += W * 0.25; py += 0;          c.arcTo(r, r, 0, 0, 0, px, py);
		px += W * 0.25; py += 0;          c.arcTo(r, r, 0, 0, 0, px, py);
		px += W * 0.25; py += H * 0.10;   c.arcTo(r, r, 0, 0, 0, px, py);

		// Right: 3 arcs top→bottom; middle spike protrudes right.
		px += W * 0.15; py += H * 0.33; c.arcTo(r, r, 0, 0, 0, px, py);
		px += 0;         py += H * 0.34; c.arcTo(r80, r80, 0, 0, 0, px, py);
		px += -W * 0.15; py += H * 0.33; c.arcTo(r, r, 0, 0, 0, px, py);

		// Bottom: 4 arcs right→left; corners spike down by 0.15*H.
		px += -W * 0.25; py += H * 0.15;  c.arcTo(r, r, 0, 0, 0, px, py);
		px += -W * 0.25; py += 0;          c.arcTo(r, r, 0, 0, 0, px, py);
		px += -W * 0.25; py += 0;          c.arcTo(r, r, 0, 0, 0, px, py);
		px += -W * 0.25; py += -H * 0.15; c.arcTo(r, r, 0, 0, 0, px, py);

		// Left: 3 arcs bottom→top; middle spike protrudes left.
		px += -W * 0.10; py += -H * 0.33; c.arcTo(r, r, 0, 0, 0, px, py);
		px += 0;          py += -H * 0.34; c.arcTo(r80, r80, 0, 0, 0, px, py);
		px += W * 0.10;  py += -H * 0.33; c.arcTo(r, r, 0, 0, 0, px, py);

		c.close();
		c.end();
	};

	MindmapBangShape.prototype.getLabelBounds = function(rect)
	{
		// Constrain the label to the inner design rectangle (80%) so
		// text doesn't spill onto the spike tips.
		var insetX = rect.width * 0.10;
		var insetY = rect.height * 0.10;
		return new mxRectangle(rect.x + insetX, rect.y + insetY,
			rect.width - insetX * 2, rect.height - insetY * 2);
	};

	mxCellRenderer.registerShape('mindmapBang', MindmapBangShape);

	// Ishikawa fish-head shape — flat left edge with a quadratic-curve
	// right side forming a pointed teardrop, matching upstream mermaid's
	// ishikawa-head path: M 0 -h/2 L 0 h/2 Q 2w 0 0 -h/2 Z
	function IshikawaHeadShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(IshikawaHeadShape, mxActor);

	IshikawaHeadShape.prototype.isRoundable = function()
	{
		return false;
	};

	IshikawaHeadShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		c.moveTo(0, 0);
		c.lineTo(0, h);
		c.quadTo(2 * w, h / 2, 0, 0);
		c.close();
		c.end();
	};

	mxCellRenderer.registerShape('ishikawaHead', IshikawaHeadShape);

	// Mermaid "odd" / rect_left_inv_arrow shape: a rectangle with a
	// left-pointing chevron on the left side.
	function OddShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(OddShape, mxActor);

	OddShape.prototype.isRoundable = function()
	{
		return false;
	};

	OddShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var notch = h / 4;

		c.moveTo(0, 0);
		c.lineTo(notch, h / 2);
		c.lineTo(0, h);
		c.lineTo(w, h);
		c.lineTo(w, 0);
		c.close();
		c.end();
	};

	OddShape.prototype.getLabelBounds = function(rect)
	{
		var notch = rect.height / 4;
		return new mxRectangle(rect.x + notch, rect.y,
			rect.width - notch, rect.height);
	};

	mxCellRenderer.registerShape('mermaidOdd', OddShape);

	// Person shape of mermaid's C4 diagrams and flowchart `@{shape: person}`
	// (mermaid 11.17, rendering-elements/shapes/person.ts): a circular head
	// drawn over a rounded body with the c4model.com proportions. The head
	// radius is 0.23 of the width, clamped to 16..56 so that a wide body keeps
	// a person-sized head, the head overlaps the body by 0.27 of its radius,
	// and the body corners are 0.177 of the width (at most 0.45 of the body
	// height). The label sits on the body, and edges end on the silhouette
	// with perimeter=mermaidPersonPerimeter.
	function MermaidPersonShape()
	{
		mxShape.call(this);
	};

	mxUtils.extend(MermaidPersonShape, mxShape);

	/**
	 * Returns the head radius, the top and height of the body and the body
	 * corner radius for the given size.
	 */
	MermaidPersonShape.getGeometry = function(w, h)
	{
		var headRadius = Math.min(Math.max(w * 0.23, 16), 56);
		var bodyTop = Math.min(h, 2 * headRadius - headRadius * 0.27);
		var bodyHeight = h - bodyTop;

		return {headRadius: headRadius, bodyTop: bodyTop, bodyHeight: bodyHeight,
			bodyRadius: Math.max(0, Math.min(w * 0.177, bodyHeight * 0.45))};
	};

	MermaidPersonShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		var g = MermaidPersonShape.getGeometry(w, h);
		var r = g.headRadius;

		var head = function()
		{
			c.ellipse(x + w / 2 - r, y, 2 * r, 2 * r);
			c.fillAndStroke();
		};

		// The head is drawn over the body so the full circle stays visible.
		// With a shadow, the head is painted first as well so its shadow
		// falls behind the body instead of onto it.
		if (this.isShadow)
		{
			head();
		}

		c.roundrect(x, y + g.bodyTop, w, g.bodyHeight, g.bodyRadius, g.bodyRadius);
		c.fillAndStroke();
		c.setShadow(false);
		head();
	};

	MermaidPersonShape.prototype.getLabelBounds = function(rect)
	{
		var g = MermaidPersonShape.getGeometry(rect.width / this.scale,
			rect.height / this.scale);

		return new mxRectangle(rect.x, rect.y + g.bodyTop * this.scale,
			rect.width, g.bodyHeight * this.scale);
	};

	mxCellRenderer.registerShape('mermaidPerson', MermaidPersonShape);

	// Actor of Mermaid's use case diagrams (Mermaid 12, shapes/usecaseActor.ts,
	// usecaseActorHollow.ts and usecaseActorAwesome.ts): the paths of the 56 x 72
	// figure, scaled to the cell. actorType selects the figure: normal (stick
	// figure with a filled head), hollow (unfilled head over a block outline
	// body) or awesome (filled bust). business=1 adds the slash through the
	// head of a business actor.
	function MermaidUsecaseActorShape()
	{
		mxShape.call(this);
	};

	mxUtils.extend(MermaidUsecaseActorShape, mxShape);

	/**
	 * Width and height of the figure the paths are defined in, centered at 0,0.
	 */
	MermaidUsecaseActorShape.prototype.figureWidth = 56;

	MermaidUsecaseActorShape.prototype.figureHeight = 72;

	/**
	 * Head circle (center y and radius) of each figure. The business slash is
	 * a chord through it.
	 */
	MermaidUsecaseActorShape.prototype.heads = {normal: [-24, 12], hollow: [-23, 9], awesome: [-21, 13]};

	MermaidUsecaseActorShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		var type = mxUtils.getValue(this.style, 'actorType', 'normal');
		type = (this.heads[type] != null) ? type : 'normal';
		var sx = w / this.figureWidth;
		var sy = h / this.figureHeight;
		var cx = x + w / 2;
		var cy = y + h / 2;

		var px = function(value)
		{
			return cx + value * sx;
		};

		var py = function(value)
		{
			return cy + value * sy;
		};

		// Closed circle of four cubic arcs, as Mermaid draws the heads
		var circle = function(ccy, r)
		{
			var k = r * 0.55228;
			c.moveTo(px(0), py(ccy + r));
			c.curveTo(px(k), py(ccy + r), px(r), py(ccy + k), px(r), py(ccy));
			c.curveTo(px(r), py(ccy - k), px(k), py(ccy - r), px(0), py(ccy - r));
			c.curveTo(px(-k), py(ccy - r), px(-r), py(ccy - k), px(-r), py(ccy));
			c.curveTo(px(-r), py(ccy + k), px(-k), py(ccy + r), px(0), py(ccy + r));
			c.close();
		};

		c.begin();

		if (type == 'hollow')
		{
			circle(-23, 9);
			c.moveTo(px(-22), py(-10));
			c.lineTo(px(22), py(-10));
			c.lineTo(px(22), py(0));
			c.lineTo(px(6), py(0));
			c.lineTo(px(22), py(17));
			c.lineTo(px(13), py(28));
			c.lineTo(px(0), py(13));
			c.lineTo(px(-13), py(28));
			c.lineTo(px(-22), py(17));
			c.lineTo(px(-6), py(0));
			c.lineTo(px(-22), py(0));
			c.close();
			c.stroke();
		}
		else if (type == 'awesome')
		{
			circle(-21, 13);
			c.moveTo(px(-24), py(25));
			c.curveTo(px(-24), py(7), px(-14), py(-3), px(0), py(-3));
			c.curveTo(px(14), py(-3), px(24), py(7), px(24), py(25));
			c.curveTo(px(24), py(28), px(21), py(30), px(18), py(30));
			c.lineTo(px(-18), py(30));
			c.curveTo(px(-21), py(30), px(-24), py(28), px(-24), py(25));
			c.close();
			c.fillAndStroke();
		}
		else
		{
			// The lines enclose no area, so only the head is filled
			circle(-24, 12);
			c.moveTo(px(0), py(-12));
			c.lineTo(px(0), py(8));
			c.moveTo(px(-17), py(-5));
			c.lineTo(px(17), py(-5));
			c.moveTo(px(0), py(8));
			c.lineTo(px(-15), py(28));
			c.moveTo(px(0), py(8));
			c.lineTo(px(15), py(28));
			c.fillAndStroke();
		}

		if (mxUtils.getValue(this.style, 'business', '0') == '1')
		{
			// Mermaid's businessMarkerPathForCircle: a chord at 60 degrees,
			// offset from the center of the head by 0.6 of its radius
			var head = this.heads[type];
			var r = head[1];
			var offset = r * 0.6;
			var half = r * Math.sqrt(1 - 0.36);
			var dx = Math.cos(Math.PI / 3);
			var dy = -Math.sin(Math.PI / 3);
			var mx = offset * -dy;
			var my = head[0] + offset * dx;

			c.setShadow(false);
			c.begin();
			c.moveTo(px(mx - half * dx), py(my - half * dy));
			c.lineTo(px(mx + half * dx), py(my + half * dy));
			c.stroke();
		}
	};

	mxCellRenderer.registerShape('mermaidUsecaseActor', MermaidUsecaseActorShape);

	// Person perimeter: the head's exposed arc joined to the body's rounded
	// outline, like the intersection outline of mermaid's person shape
	mxPerimeter.MermaidPersonPerimeter = function (bounds, vertex, next, orthogonal)
	{
		var s = (vertex != null) ? vertex.view.scale : 1;
		var g = MermaidPersonShape.getGeometry(bounds.width / s, bounds.height / s);
		var x = bounds.x;
		var y = bounds.y;
		var w = bounds.width;
		var h = bounds.height;
		var r = g.headRadius * s;
		var top = y + g.bodyTop * s;
		var br = g.bodyRadius * s;
		var cx = x + w / 2;
		var cy = y + r;
		var points = [];

		// Angles in degrees, clockwise from the positive x-axis as y points down
		var arc = function(acx, acy, ar, from, to, n)
		{
			for (var i = 0; i <= n; i++)
			{
				var a = (from + (to - from) * i / n) * Math.PI / 180;
				points.push(new mxPoint(acx + ar * Math.cos(a), acy + ar * Math.sin(a)));
			}
		};

		// Where the head meets the top of the body
		var join = Math.asin(Math.max(-1, Math.min(1, (top - cy) / r))) * 180 / Math.PI;

		arc(cx, cy, r, 180 - join, 360 + join, 24);
		arc(x + w - br, top + br, br, 270, 360, 6);
		arc(x + w - br, y + h - br, br, 0, 90, 6);
		arc(x + br, y + h - br, br, 90, 180, 6);
		arc(x + br, top + br, br, 180, 270, 6);
		points.push(points[0]);

		return getOutlinePerimeterPoint(bounds, points, next, orthogonal);
	};

	mxStyleRegistry.putValue('mermaidPersonPerimeter', mxPerimeter.MermaidPersonPerimeter);

	// Block-arrow shape used by the mermaid block diagram. Verbatim port
	// of mermaid's blockArrowHelper getArrowPoints — every direction
	// combination renders as one closed polygon.
	function MermaidBlockArrowShape()
	{
		mxActor.call(this);
	};

	mxUtils.extend(MermaidBlockArrowShape, mxActor);

	MermaidBlockArrowShape.prototype.isRoundable = function()
	{
		return false;
	};

	MermaidBlockArrowShape.prototype.paintVertexShape = function(c, x, y, w, h)
	{
		if (c.setLineJoin) c.setLineJoin('round');
		mxActor.prototype.paintVertexShape.apply(this, arguments);
	};

	MermaidBlockArrowShape.prototype.redrawPath = function(c, x, y, w, h)
	{
		var dirsStr = mxUtils.getValue(this.style, 'dirs', 'right');
		var directions = {};
		dirsStr.split(/[,| ]+/).forEach(function (d)
		{
			d = d.trim().toLowerCase();
			if (d === 'x') { directions.right = true; directions.left = true; }
			else if (d === 'y') { directions.up = true; directions.down = true; }
			else if (d) { directions[d] = true; }
		});

		var nodePad = parseFloat(mxUtils.getValue(this.style, 'nodePadding', '8'));
		var midpoint = h / 2;
		var pad = nodePad / 2;
		var pts;

		if (directions.right && directions.left && directions.up && directions.down)
		{
			pts = [
				[0, 0], [midpoint, 0],
				[w / 2, 2 * pad],
				[w - midpoint, 0], [w, 0],
				[w, -h / 3], [w + 2 * pad, -h / 2], [w, -2 * h / 3], [w, -h],
				[w - midpoint, -h], [w / 2, -h - 2 * pad], [midpoint, -h],
				[0, -h], [0, -2 * h / 3], [-2 * pad, -h / 2], [0, -h / 3]
			];
		}
		else if (directions.right && directions.left && directions.up)
		{
			pts = [
				[midpoint, 0], [w - midpoint, 0],
				[w, -h / 2],
				[w - midpoint, -h], [midpoint, -h],
				[0, -h / 2]
			];
		}
		else if (directions.right && directions.left && directions.down)
		{
			pts = [
				[0, 0], [midpoint, -h], [w - midpoint, -h], [w, 0]
			];
		}
		else if (directions.right && directions.up && directions.down)
		{
			pts = [
				[0, 0], [w, -midpoint], [w, -h + midpoint], [0, -h]
			];
		}
		else if (directions.left && directions.up && directions.down)
		{
			pts = [
				[w, 0], [0, -midpoint], [0, -h + midpoint], [w, -h]
			];
		}
		else if (directions.right && directions.left)
		{
			pts = [
				[midpoint, 0], [midpoint, -pad],
				[w - midpoint, -pad], [w - midpoint, 0],
				[w, -h / 2],
				[w - midpoint, -h], [w - midpoint, -h + pad],
				[midpoint, -h + pad], [midpoint, -h],
				[0, -h / 2]
			];
		}
		else if (directions.up && directions.down)
		{
			pts = [
				[w / 2, 0],
				[0, -pad], [midpoint, -pad],
				[midpoint, -h + pad], [0, -h + pad],
				[w / 2, -h],
				[w, -h + pad],
				[w - midpoint, -h + pad], [w - midpoint, -pad],
				[w, -pad]
			];
		}
		else if (directions.right && directions.up)
		{
			pts = [[0, 0], [w, -midpoint], [0, -h]];
		}
		else if (directions.right && directions.down)
		{
			pts = [[0, 0], [w, 0], [0, -h]];
		}
		else if (directions.left && directions.up)
		{
			pts = [[w, 0], [0, -midpoint], [w, -h]];
		}
		else if (directions.left && directions.down)
		{
			pts = [[w, 0], [0, 0], [w, -h]];
		}
		else if (directions.right)
		{
			pts = [
				[midpoint, -pad], [w - midpoint, -pad], [w - midpoint, 0],
				[w, -h / 2],
				[w - midpoint, -h], [w - midpoint, -h + pad],
				[midpoint, -h + pad]
			];
		}
		else if (directions.left)
		{
			pts = [
				[midpoint, 0], [midpoint, -pad],
				[w - midpoint, -pad], [w - midpoint, -h + pad],
				[midpoint, -h + pad], [midpoint, -h],
				[0, -h / 2]
			];
		}
		else if (directions.up)
		{
			pts = [
				[midpoint, -pad],
				[midpoint, -h + pad], [0, -h + pad],
				[w / 2, -h],
				[w, -h + pad],
				[w - midpoint, -h + pad], [w - midpoint, -pad]
			];
		}
		else if (directions.down)
		{
			pts = [
				[w / 2, 0],
				[0, -pad], [midpoint, -pad],
				[midpoint, -h + pad],
				[w - midpoint, -h + pad], [w - midpoint, -pad],
				[w, -pad]
			];
		}
		else
		{
			pts = [[0, 0], [w, 0], [w, -h], [0, -h]];
		}

		c.moveTo(pts[0][0], h + pts[0][1]);

		for (var i = 1; i < pts.length; i++)
		{
			c.lineTo(pts[i][0], h + pts[i][1]);
		}

		c.close();
		c.end();
	};

	mxCellRenderer.registerShape('mermaidBlockArrow', MermaidBlockArrowShape);

	// Sankey flow band used by the mermaid sankey renderer. d3-sankey
	// draws each link as the cubic `M x0,y0 C mx,y0 mx,y1 x1,y1`
	// (mx = horizontal midpoint between the terminals) stroked at the
	// band thickness. mxGraph cannot put a fill gradient on an edge
	// stroke, so this shape paints the equivalent ribbon outline
	// instead: the curve is sampled and offset perpendicular to its
	// tangent by ±width/2 (matching SVG stroke geometry), closed with
	// the butt caps at the ends, and filled — fillColor/gradientColor
	// with gradientDirection=east reproduce mermaid's source→target
	// link gradient. Style `width` is the band thickness.
	function MermaidSankeyLinkShape()
	{
		mxConnector.call(this);
	};

	mxUtils.extend(MermaidSankeyLinkShape, mxConnector);

	MermaidSankeyLinkShape.prototype.defaultWidth = 10;

	MermaidSankeyLinkShape.prototype.getEdgeWidth = function()
	{
		return Math.max(1, mxUtils.getNumber(this.style, 'width', this.defaultWidth));
	};

	// The band is a pure fill — skip the half-pixel crisp-stroke offset
	// so it lands on exact model coordinates.
	MermaidSankeyLinkShape.prototype.getSvgScreenOffset = function()
	{
		return 0;
	};

	MermaidSankeyLinkShape.prototype.augmentBoundingBox = function(bbox)
	{
		mxShape.prototype.augmentBoundingBox.apply(this, arguments);

		// The band's x-extent ends exactly at the terminals (the end
		// tangents are horizontal), so only grow vertically.
		var grow = (this.getEdgeWidth() / 2 + this.strokewidth) * this.scale;
		bbox.y -= grow;
		bbox.height += 2 * grow;
	};

	MermaidSankeyLinkShape.prototype.paintEdgeShape = function(c, pts)
	{
		var p0 = pts[0];
		var pe = pts[pts.length - 1];

		if (p0 == null || pe == null)
		{
			return;
		}

		var x0 = p0.x, y0 = p0.y;
		var x1 = pe.x, y1 = pe.y;
		var mx = (x0 + x1) / 2;
		var hw = this.getEdgeWidth() / 2;

		// Control points are (mx, y0) and (mx, y1), so the derivative
		// reduces to x'(t) = 3u²(mx-x0) + 3t²(x1-mx), y'(t) = 6ut(y1-y0).
		var n = 32;
		var side1 = [];
		var side2 = [];

		for (var i = 0; i <= n; i++)
		{
			var t = i / n;
			var u = 1 - t;
			var x = u * u * u * x0 + 3 * u * u * t * mx + 3 * u * t * t * mx + t * t * t * x1;
			var y = u * u * u * y0 + 3 * u * u * t * y0 + 3 * u * t * t * y1 + t * t * t * y1;
			var dx = 3 * u * u * (mx - x0) + 3 * t * t * (x1 - mx);
			var dy = 6 * u * t * (y1 - y0);
			var len = Math.sqrt(dx * dx + dy * dy);

			if (len == 0)
			{
				dx = 1;
				dy = 0;
				len = 1;
			}

			var nx = -dy / len * hw;
			var ny = dx / len * hw;

			side1.push(new mxPoint(x + nx, y + ny));
			side2.push(new mxPoint(x - nx, y - ny));
		}

		c.begin();
		c.moveTo(side1[0].x, side1[0].y);

		for (var i = 1; i <= n; i++)
		{
			c.lineTo(side1[i].x, side1[i].y);
		}

		for (var i = n; i >= 0; i--)
		{
			c.lineTo(side2[i].x, side2[i].y);
		}

		c.close();

		// fillAndStroke nulls c.node, so grab the emitted <path> first.
		var bandNode = c.node;
		c.fillAndStroke();

		// Mermaid composites overlapping bands with multiply so
		// crossings darken. Only SVG canvases expose the emitted
		// element; canvas2d/XML exports render without the blend.
		if (bandNode != null && bandNode.setAttribute != null &&
			bandNode.parentNode != null)
		{
			var prevStyle = bandNode.getAttribute('style');
			bandNode.setAttribute('style', (prevStyle != null && prevStyle != '' ?
				prevStyle + ';' : '') + 'mix-blend-mode:multiply');

			// Multiply also blends the band with the page behind the
			// diagram, which turns it black on a dark background (dark
			// mode, dark exports). Isolating the group of all cells keeps
			// the page out of the blend, so overlapping bands and the cells
			// below them still darken. In the editor the canvas writes into
			// the shape's own node, whose parent is the view's draw pane;
			// exports write into the group of all cells.
			var cellsNode = (c.root == this.node) ? ((this.node != null) ?
				this.node.parentNode : null) : c.root;

			if (cellsNode != null && cellsNode.style != null &&
				cellsNode.style.isolation != 'isolate')
			{
				cellsNode.style.isolation = 'isolate';
			}
		}
	};

	mxCellRenderer.registerShape('mermaidSankeyLink', MermaidSankeyLinkShape);

	// Handlers are only added if mxVertexHandler is defined (ie. not in embedded graph)
	if (typeof mxVertexHandler !== 'undefined')
	{
		function createHandle(state, keys, getPositionFn, setPositionFn, ignoreGrid, redrawEdges, executeFn)
		{
			var handle = new mxHandle(state, null, mxVertexHandler.prototype.secondaryHandleImage);
			
			handle.execute = function(me)
			{
				for (var i = 0; i < keys.length; i++)
				{	
					this.copyStyle(keys[i]);
				}
				
				if (executeFn)
				{
					executeFn(me);
				}
			};
			
			handle.getPosition = getPositionFn;
			handle.setPosition = setPositionFn;
			handle.ignoreGrid = (ignoreGrid != null) ? ignoreGrid : true;
			
			// Overridden to update connected edges
			if (redrawEdges)
			{
				var positionChanged = handle.positionChanged;
				
				handle.positionChanged = function()
				{
					positionChanged.apply(this, arguments);
					
					// Redraws connected edges TODO: Include child edges
					state.view.invalidate(this.state.cell);
					state.view.validate();
				};
			}
			
			return handle;
		};
		
		function createArcHandle(state, yOffset)
		{
			return createHandle(state, [mxConstants.STYLE_ARCSIZE], function(bounds)
			{
				var tmp = (yOffset != null) ? yOffset : bounds.height / 8;
				
				if (mxUtils.getValue(state.style, mxConstants.STYLE_ABSOLUTE_ARCSIZE, 0) == '1')
				{
					var arcSize = mxUtils.getValue(state.style, mxConstants.STYLE_ARCSIZE, mxConstants.LINE_ARCSIZE) / 2;
					
					return new mxPoint(bounds.x + bounds.width - Math.min(bounds.width / 2, arcSize), bounds.y + tmp);
				}
				else
				{
					var arcSize = Math.max(0, parseFloat(mxUtils.getValue(state.style,
						mxConstants.STYLE_ARCSIZE, mxConstants.RECTANGLE_ROUNDING_FACTOR * 100))) / 100;
					
					return new mxPoint(bounds.x + bounds.width - Math.min(Math.max(bounds.width / 2, bounds.height / 2),
						Math.min(bounds.width, bounds.height) * arcSize), bounds.y + tmp);
				}
			}, function(bounds, pt, me)
			{
				if (mxUtils.getValue(state.style, mxConstants.STYLE_ABSOLUTE_ARCSIZE, 0) == '1')
				{
					this.state.style[mxConstants.STYLE_ARCSIZE] = Math.round(Math.max(0, Math.min(bounds.width,
						(bounds.x + bounds.width - pt.x) * 2)));
				}
				else
				{
					var f = Math.min(50, Math.max(0, (bounds.width - pt.x + bounds.x) * 100 /
						Math.min(bounds.width, bounds.height)));
					this.state.style[mxConstants.STYLE_ARCSIZE] = Math.round(f);
				}
			});
		}

		function createArcHandleFunction()
		{
			return function(state)
			{
				var handles = [];
				
				if (mxUtils.getValue(state.style, mxConstants.STYLE_ROUNDED, false))
				{
					handles.push(createArcHandle(state));
				}
				
				return handles;
			};
		};
		
		function createTrapezoidHandleFunction(max, defaultValue, fixedDefaultValue)
		{
			max = (max != null) ? max : 0.5;
			
			return function(state)
			{
				var handles = [createHandle(state, ['size'], function(bounds)
				{
					var fixed = (fixedDefaultValue != null) ? mxUtils.getValue(this.state.style, 'fixedSize', '0') != '0' : null;
					var size = Math.max(0, parseFloat(mxUtils.getValue(this.state.style, 'size', (fixed) ? fixedDefaultValue : defaultValue)));
					
					return new mxPoint(bounds.x + Math.min(bounds.width * 0.75 * max, size * ((fixed) ? 0.75 : bounds.width * 0.75)), bounds.y + bounds.height / 4);
				}, function(bounds, pt)
				{
					var fixed = (fixedDefaultValue != null) ? mxUtils.getValue(this.state.style, 'fixedSize', '0') != '0' : null;
					var size = (fixed) ? (pt.x - bounds.x) : Math.max(0, Math.min(max, (pt.x - bounds.x) / bounds.width * 0.75));
					
					this.state.style['size'] = size;
				}, false, true)];
				
				if (mxUtils.getValue(state.style, mxConstants.STYLE_ROUNDED, false))
				{
					handles.push(createArcHandle(state));
				}
				
				return handles;
			};
		};
		
		function createDisplayHandleFunction(defaultValue, allowArcHandle, max, redrawEdges, fixedDefaultValue)
		{
			max = (max != null) ? max : 0.5;
			
			return function(state)
			{
				var handles = [createHandle(state, ['size'], function(bounds)
				{
					var fixed = (fixedDefaultValue != null) ? mxUtils.getValue(this.state.style, 'fixedSize', '0') != '0' : null;
					var size = parseFloat(mxUtils.getValue(this.state.style, 'size', (fixed) ? fixedDefaultValue : defaultValue));
	
					return new mxPoint(bounds.x + Math.max(0, Math.min(bounds.width * 0.5, size * ((fixed) ? 1 : bounds.width))), bounds.getCenterY());
				}, function(bounds, pt, me)
				{
					var fixed = (fixedDefaultValue != null) ? mxUtils.getValue(this.state.style, 'fixedSize', '0') != '0' : null;
					var size = (fixed) ? (pt.x - bounds.x) : Math.max(0, Math.min(max, (pt.x - bounds.x) / bounds.width));
					
					this.state.style['size'] = size;
				}, false, redrawEdges)];
				
				if (allowArcHandle && mxUtils.getValue(state.style, mxConstants.STYLE_ROUNDED, false))
				{
					handles.push(createArcHandle(state));
				}
				
				return handles;
			};
		};
		
		function createCubeHandleFunction(factor, defaultValue, allowArcHandle)
		{
			return function(state)
			{
				var handles = [createHandle(state, ['size'], function(bounds)
				{
					var size = Math.max(0, Math.min(bounds.width, Math.min(bounds.height, parseFloat(
						mxUtils.getValue(this.state.style, 'size', defaultValue))))) * factor;
					
					return new mxPoint(bounds.x + size, bounds.y + size);
				}, function(bounds, pt)
				{
					this.state.style['size'] = Math.round(Math.max(0, Math.min(Math.min(bounds.width, pt.x - bounds.x),
							Math.min(bounds.height, pt.y - bounds.y))) / factor);
				}, false)];
				
				if (allowArcHandle && mxUtils.getValue(state.style, mxConstants.STYLE_ROUNDED, false))
				{
					handles.push(createArcHandle(state));
				}
				
				return handles;
			};
		};
		
		function createCylinderHandleFunction(defaultValue)
		{
			return function(state)
			{
				return [createHandle(state, ['size'], function(bounds)
				{
					var size = Math.max(0, Math.min(bounds.height * 0.5, parseFloat(mxUtils.getValue(this.state.style, 'size', defaultValue))));

					return new mxPoint(bounds.x, bounds.y + size);
				}, function(bounds, pt)
				{
					this.state.style['size'] = Math.max(0, pt.y - bounds.y);
				}, true)];
			}
		};
		
		function createArrowHandleFunction(maxSize)
		{
			return function(state)
			{
				return [createHandle(state, ['arrowWidth', 'arrowSize'], function(bounds)
				{
					var aw = Math.max(0, Math.min(1, mxUtils.getValue(this.state.style, 'arrowWidth', SingleArrowShape.prototype.arrowWidth)));
					var as = Math.max(0, Math.min(maxSize, mxUtils.getValue(this.state.style, 'arrowSize', SingleArrowShape.prototype.arrowSize)));
					
					return new mxPoint(bounds.x + (1 - as) * bounds.width, bounds.y + (1 - aw) * bounds.height / 2);
				}, function(bounds, pt)
				{
					this.state.style['arrowWidth'] = Math.max(0, Math.min(1, Math.abs(bounds.y + bounds.height / 2 - pt.y) / bounds.height * 2));
					this.state.style['arrowSize'] = Math.max(0, Math.min(maxSize, (bounds.x + bounds.width - pt.x) / (bounds.width)));
				})];
			};
		};
		
		function createWedgeHandleFunction(defaultValue, spacing)
		{
			return function(state)
			{
				return [createEdgeHandle(state, ['startWidth'], true, function(dist, nx, ny, p0, p1)
				{
					var w = mxUtils.getNumber(state.style, 'startWidth', defaultValue) * state.view.scale + spacing;
	
					return new mxPoint(p0.x + nx * dist / 4 + ny * w / 2, p0.y + ny * dist / 4 - nx * w / 2);
				}, function(dist, nx, ny, p0, p1, pt)
				{
					var w = Math.sqrt(mxUtils.ptSegDistSq(p0.x, p0.y, p1.x, p1.y, pt.x, pt.y));					
					state.style['startWidth'] = Math.round(w * 2) / state.view.scale - spacing;
				})];
			};
		};

		function createEdgeHandle(state, keys, start, getPosition, setPosition)
		{
			return createHandle(state, keys, function(bounds)
			{
				var pts = state.absolutePoints;

				if (pts != null && pts.length > 0)
				{
					var n = pts.length - 1;
					
					var tr = state.view.translate;
					var s = state.view.scale;
					
					var p0 = (start) ? pts[0] : pts[n];
					var p1 = (start) ? pts[1] : pts[n - 1];
					var dx = (start) ? p1.x - p0.x : p1.x - p0.x;
					var dy = (start) ? p1.y - p0.y : p1.y - p0.y;

					var dist = Math.sqrt(dx * dx + dy * dy);
					
					var pt = getPosition.call(this, dist, dx / dist, dy / dist, p0, p1);
					
					return new mxPoint(pt.x / s - tr.x, pt.y / s - tr.y);
				}
				else
				{
					return null;
				}
			}, function(bounds, pt, me)
			{
				var pts = state.absolutePoints;
				var n = pts.length - 1;
				
				var tr = state.view.translate;
				var s = state.view.scale;
				
				var p0 = (start) ? pts[0] : pts[n];
				var p1 = (start) ? pts[1] : pts[n - 1];
				var dx = (start) ? p1.x - p0.x : p1.x - p0.x;
				var dy = (start) ? p1.y - p0.y : p1.y - p0.y;

				var dist = Math.sqrt(dx * dx + dy * dy);
				pt.x = (pt.x + tr.x) * s;
				pt.y = (pt.y + tr.y) * s;

				setPosition.call(this, dist, dx / dist, dy / dist, p0, p1, pt, me);
			});
		};
		
		function createEdgeWidthHandle(state, start, spacing)
		{
			return createEdgeHandle(state, ['width'], start, function(dist, nx, ny, p0, p1)
			{
				var w = state.shape.getEdgeWidth() * state.view.scale + spacing;

				return new mxPoint(p0.x + nx * dist / 4 + ny * w / 2, p0.y + ny * dist / 4 - nx * w / 2);
			}, function(dist, nx, ny, p0, p1, pt)
			{
				var w = Math.sqrt(mxUtils.ptSegDistSq(p0.x, p0.y, p1.x, p1.y, pt.x, pt.y));
				state.style['width'] = Math.round(Math.round(w * 2) / state.view.scale - spacing);
			});
		};
		
		function ptLineDistance(x1, y1, x2, y2, x0, y0)
		{
			return Math.abs((y2 - y1) * x0 - (x2 - x1) * y0 + x2 * y1 - y2 * x1) / Math.sqrt((y2 - y1) * (y2 - y1) + (x2 - x1) * (x2 - x1));
		}

		// Width handles of the tapered arrow at the painted start and end of the band
		function createTaperedWidthHandle(state, start, spacing)
		{
			var key = (start) ? 'startWidth' : 'endWidth';
			var getFrame = function()
			{
				return (state.shape != null && state.shape.getWidthHandleFrame != null) ?
					state.shape.getWidthHandleFrame(start) : null;
			};

			return createHandle(state, [key], function(bounds)
			{
				var f = getFrame();

				if (f != null)
				{
					var s = state.view.scale;
					var tr = state.view.translate;
					var sw = state.shape.getStartWidth();
					var ew = state.shape.getEndWidth();
					var w = (sw + (ew - sw) * f.t) * s / 2 + spacing;

					return new mxPoint((f.x + f.nx * w) / s - tr.x,
						(f.y + f.ny * w) / s - tr.y);
				}

				return null;
			}, function(bounds, pt)
			{
				var f = getFrame();

				if (f != null)
				{
					var s = state.view.scale;
					var tr = state.view.translate;
					var d = ((pt.x + tr.x) * s - f.x) * f.nx + ((pt.y + tr.y) * s - f.y) * f.ny;

					// Local width at the handle and the width at the end it controls
					var w = 2 * Math.max(0, d - spacing) / s;
					var value = (start) ? (w - state.shape.getEndWidth() * f.t) / (1 - f.t) :
						(w - state.shape.getStartWidth() * (1 - f.t)) / f.t;

					state.style[key] = Math.min(999, Math.max(0, Math.round(value)));
				}
			});
		};

		var handleFactory = {
			'taperedArrow': function(state)
			{
				var spacing = 5;

				return [createTaperedWidthHandle(state, true, spacing),
					createTaperedWidthHandle(state, false, spacing)];
			},
			'link': function(state)
			{
				var spacing = 10;

				return [createEdgeWidthHandle(state, true, spacing), createEdgeWidthHandle(state, false, spacing)];
			},
			'pipe': function(state)
			{
				var spacing = 10;

				return [createEdgeWidthHandle(state, true, spacing), createEdgeWidthHandle(state, false, spacing)];
			},
			'flexArrow': function(state)
			{
				// Do not use state.shape.startSize/endSize since it is cached
				var tol = state.view.graph.gridSize / state.view.scale;
				var handles = [];
				
				if (mxUtils.getValue(state.style, mxConstants.STYLE_STARTARROW, mxConstants.NONE) != mxConstants.NONE)
				{
					handles.push(createEdgeHandle(state, ['width', mxConstants.STYLE_STARTSIZE, mxConstants.STYLE_ENDSIZE], true, function(dist, nx, ny, p0, p1)
					{
						var w = (state.shape.getEdgeWidth() - state.shape.strokewidth) * state.view.scale;
						var l = mxUtils.getNumber(state.style, mxConstants.STYLE_STARTSIZE, mxConstants.ARROW_SIZE / 5) * 3 * state.view.scale;
						
						return new mxPoint(p0.x + nx * (l + state.shape.strokewidth * state.view.scale) + ny * w / 2,
							p0.y + ny * (l + state.shape.strokewidth * state.view.scale) - nx * w / 2);
					}, function(dist, nx, ny, p0, p1, pt, me)
					{
						var w = Math.sqrt(mxUtils.ptSegDistSq(p0.x, p0.y, p1.x, p1.y, pt.x, pt.y));
						var l = mxUtils.ptLineDist(p0.x, p0.y, p0.x + ny, p0.y - nx, pt.x, pt.y);

						state.style[mxConstants.STYLE_STARTSIZE] = Math.round((l - state.shape.strokewidth) / 3 / state.view.scale);
						state.style['width'] = Math.round(w * 2 / state.view.scale);

						// Applies to opposite side
						if (mxEvent.isShiftDown(me.getEvent()) || mxEvent.isControlDown(me.getEvent()))
						{
							state.style[mxConstants.STYLE_ENDSIZE] = state.style[mxConstants.STYLE_STARTSIZE];
						}

						// Snaps to end geometry
						if (!mxEvent.isAltDown(me.getEvent()))
						{
							if (Math.abs(parseFloat(state.style[mxConstants.STYLE_STARTSIZE]) - parseFloat(state.style[mxConstants.STYLE_ENDSIZE])) < tol / 6)
							{
								state.style[mxConstants.STYLE_STARTSIZE] = state.style[mxConstants.STYLE_ENDSIZE];
							}
						}
					}));
					
					handles.push(createEdgeHandle(state, ['startWidth', 'endWidth', mxConstants.STYLE_STARTSIZE, mxConstants.STYLE_ENDSIZE], true, function(dist, nx, ny, p0, p1)
					{
						var w = (state.shape.getStartArrowWidth() - state.shape.strokewidth) * state.view.scale;
						var l = mxUtils.getNumber(state.style, mxConstants.STYLE_STARTSIZE, mxConstants.ARROW_SIZE / 5) * 3 * state.view.scale;
						
						return new mxPoint(p0.x + nx * (l + state.shape.strokewidth * state.view.scale) + ny * w / 2,
							p0.y + ny * (l + state.shape.strokewidth * state.view.scale) - nx * w / 2);
					}, function(dist, nx, ny, p0, p1, pt, me)
					{
						var w = Math.sqrt(mxUtils.ptSegDistSq(p0.x, p0.y, p1.x, p1.y, pt.x, pt.y));
						var l = mxUtils.ptLineDist(p0.x, p0.y, p0.x + ny, p0.y - nx, pt.x, pt.y);

						state.style[mxConstants.STYLE_STARTSIZE] = Math.round((l - state.shape.strokewidth) / 3 / state.view.scale);
						state.style['startWidth'] = Math.round(Math.max(0, Math.round(w * 2) - state.shape.getEdgeWidth()) / state.view.scale);

						// Applies to opposite side
						if (mxEvent.isShiftDown(me.getEvent()) || mxEvent.isControlDown(me.getEvent()))
						{
							state.style[mxConstants.STYLE_ENDSIZE] = state.style[mxConstants.STYLE_STARTSIZE];
							state.style['endWidth'] = state.style['startWidth'];
						}
						
						// Snaps to endWidth
						if (!mxEvent.isAltDown(me.getEvent()))
						{
							if (Math.abs(parseFloat(state.style[mxConstants.STYLE_STARTSIZE]) - parseFloat(state.style[mxConstants.STYLE_ENDSIZE])) < tol / 6)
							{
								state.style[mxConstants.STYLE_STARTSIZE] = state.style[mxConstants.STYLE_ENDSIZE];
							}
							
							if (Math.abs(parseFloat(state.style['startWidth']) - parseFloat(state.style['endWidth'])) < tol)
							{
								state.style['startWidth'] = state.style['endWidth'];
							}
						}
					}));
				}
				
				if (mxUtils.getValue(state.style, mxConstants.STYLE_ENDARROW, mxConstants.NONE) != mxConstants.NONE)
				{
					handles.push(createEdgeHandle(state, ['width', mxConstants.STYLE_STARTSIZE, mxConstants.STYLE_ENDSIZE], false, function(dist, nx, ny, p0, p1)
					{
						var w = (state.shape.getEdgeWidth() - state.shape.strokewidth) * state.view.scale;
						var l = mxUtils.getNumber(state.style, mxConstants.STYLE_ENDSIZE, mxConstants.ARROW_SIZE / 5) * 3 * state.view.scale;
						
						return new mxPoint(p0.x + nx * (l + state.shape.strokewidth * state.view.scale) - ny * w / 2,
							p0.y + ny * (l + state.shape.strokewidth * state.view.scale) + nx * w / 2);
					}, function(dist, nx, ny, p0, p1, pt, me)
					{
						var w = Math.sqrt(mxUtils.ptSegDistSq(p0.x, p0.y, p1.x, p1.y, pt.x, pt.y));
						var l = mxUtils.ptLineDist(p0.x, p0.y, p0.x + ny, p0.y - nx, pt.x, pt.y);

						state.style[mxConstants.STYLE_ENDSIZE] = Math.round((l - state.shape.strokewidth) / 3 / state.view.scale);
						state.style['width'] = Math.round(w * 2 / state.view.scale);

						// Applies to opposite side
						if (mxEvent.isShiftDown(me.getEvent()) || mxEvent.isControlDown(me.getEvent()))
						{
							state.style[mxConstants.STYLE_STARTSIZE] = state.style[mxConstants.STYLE_ENDSIZE];
						}

						// Snaps to start geometry
						if (!mxEvent.isAltDown(me.getEvent()))
						{
							if (Math.abs(parseFloat(state.style[mxConstants.STYLE_ENDSIZE]) - parseFloat(state.style[mxConstants.STYLE_STARTSIZE])) < tol / 6)
							{
								state.style[mxConstants.STYLE_ENDSIZE] = state.style[mxConstants.STYLE_STARTSIZE];
							}
						}
					}));
					
					handles.push(createEdgeHandle(state, ['startWidth', 'endWidth', mxConstants.STYLE_STARTSIZE, mxConstants.STYLE_ENDSIZE], false, function(dist, nx, ny, p0, p1)
					{
						var w = (state.shape.getEndArrowWidth() - state.shape.strokewidth) * state.view.scale;
						var l = mxUtils.getNumber(state.style, mxConstants.STYLE_ENDSIZE, mxConstants.ARROW_SIZE / 5) * 3 * state.view.scale;
						
						return new mxPoint(p0.x + nx * (l + state.shape.strokewidth * state.view.scale) - ny * w / 2,
							p0.y + ny * (l + state.shape.strokewidth * state.view.scale) + nx * w / 2);
					}, function(dist, nx, ny, p0, p1, pt, me)
					{
						var w = Math.sqrt(mxUtils.ptSegDistSq(p0.x, p0.y, p1.x, p1.y, pt.x, pt.y));
						var l = mxUtils.ptLineDist(p0.x, p0.y, p0.x + ny, p0.y - nx, pt.x, pt.y);

						state.style[mxConstants.STYLE_ENDSIZE] = Math.round((l - state.shape.strokewidth) / 3 / state.view.scale);
						state.style['endWidth'] = Math.round(Math.max(0, Math.round(w * 2) - state.shape.getEdgeWidth()) / state.view.scale);

						// Applies to opposite side
						if (mxEvent.isShiftDown(me.getEvent()) || mxEvent.isControlDown(me.getEvent()))
						{
							state.style[mxConstants.STYLE_STARTSIZE] = state.style[mxConstants.STYLE_ENDSIZE];
							state.style['startWidth'] = state.style['endWidth'];
						}
					
						// Snaps to start geometry
						if (!mxEvent.isAltDown(me.getEvent()))
						{
							if (Math.abs(parseFloat(state.style[mxConstants.STYLE_ENDSIZE]) - parseFloat(state.style[mxConstants.STYLE_STARTSIZE])) < tol / 6)
							{
								state.style[mxConstants.STYLE_ENDSIZE] = state.style[mxConstants.STYLE_STARTSIZE];
							}
							
							if (Math.abs(parseFloat(state.style['endWidth']) - parseFloat(state.style['startWidth'])) < tol)
							{
								state.style['endWidth'] = state.style['startWidth'];
							}
						}
					}));
				}
				
				return handles;
			},
			'swimlane': function(state)
			{
				var handles = [];
				
				if (mxUtils.getValue(state.style, mxConstants.STYLE_ROUNDED))
				{
					var size = parseFloat(mxUtils.getValue(state.style, mxConstants.STYLE_STARTSIZE, mxConstants.DEFAULT_STARTSIZE));
					handles.push(createArcHandle(state, size / 2));
				}

				// Start size handle must be last item in handles for hover to work in tables (see mouse event handler in Graph)
				handles.push(createHandle(state, [mxConstants.STYLE_STARTSIZE], function(bounds)
				{
					var size = parseFloat(mxUtils.getValue(state.style, mxConstants.STYLE_STARTSIZE, mxConstants.DEFAULT_STARTSIZE));
					
					if (mxUtils.getValue(state.style, mxConstants.STYLE_HORIZONTAL, 1) == 1)
					{
						return new mxPoint(bounds.getCenterX(), bounds.y + Math.max(0, Math.min(bounds.height, size)));
					}
					else
					{
						return new mxPoint(bounds.x + Math.max(0, Math.min(bounds.width, size)), bounds.getCenterY());
					}
				}, function(bounds, pt)
				{	
					state.style[mxConstants.STYLE_STARTSIZE] =
						(mxUtils.getValue(this.state.style, mxConstants.STYLE_HORIZONTAL, 1) == 1) ?
							Math.round(Math.max(0, Math.min(bounds.height, pt.y - bounds.y))) :
							Math.round(Math.max(0, Math.min(bounds.width, pt.x - bounds.x)));
				}, false, null, function(me)
				{
					var graph = state.view.graph;
					
					if (!mxEvent.isShiftDown(me.getEvent()) && !mxEvent.isControlDown(me.getEvent()) &&
						(graph.isTableRow(state.cell) || graph.isTableCell(state.cell)))
					{
						var dir = graph.getSwimlaneDirection(state.style);
						var parent = graph.model.getParent(state.cell);
						var cells = graph.model.getChildCells(parent, true);
						var temp = [];
						
						for (var i = 0; i < cells.length; i++)
						{
							// Finds siblings with the same direction and to set start size
							if (cells[i] != state.cell && graph.isSwimlane(cells[i]) &&
								graph.getSwimlaneDirection(graph.getCurrentCellStyle(
								cells[i])) == dir)
							{
								temp.push(cells[i]);
							}
						}
						
						graph.setCellStyles(mxConstants.STYLE_STARTSIZE,
							state.style[mxConstants.STYLE_STARTSIZE], temp);
					}					
				}));
				
				return handles;
			},
			'label': createArcHandleFunction(),
			'ext': createArcHandleFunction(),
			'rectangle': createArcHandleFunction(),
			'triangle': createArcHandleFunction(),
			'rhombus': createArcHandleFunction(),
			'umlLifeline': function(state)
			{
				return [createHandle(state, ['size'], function(bounds)
				{
					var size = Math.max(0, Math.min(bounds.height, parseFloat(mxUtils.getValue(this.state.style, 'size', UmlLifeline.prototype.size))));
					
					return new mxPoint(bounds.getCenterX(), bounds.y + size);
				}, function(bounds, pt)
				{	
					this.state.style['size'] = Math.round(Math.max(0, Math.min(bounds.height, pt.y - bounds.y)));
				}, false)];
			},
			'umlFrame': function(state)
			{
				var handles = [createHandle(state, ['width', 'height'], function(bounds)
				{
					var w0 = Math.max(UmlFrame.prototype.corner, Math.min(bounds.width, mxUtils.getValue(this.state.style, 'width', UmlFrame.prototype.width)));
					var h0 = Math.max(UmlFrame.prototype.corner * 1.5, Math.min(bounds.height, mxUtils.getValue(this.state.style, 'height', UmlFrame.prototype.height)));

					return new mxPoint(bounds.x + w0, bounds.y + h0);
				}, function(bounds, pt)
				{
					this.state.style['width'] = Math.round(Math.max(UmlFrame.prototype.corner, Math.min(bounds.width, pt.x - bounds.x)));
					this.state.style['height'] = Math.round(Math.max(UmlFrame.prototype.corner * 1.5, Math.min(bounds.height, pt.y - bounds.y)));
				}, false)];
				
				return handles;
			},
			'process': function(state)
			{
				var handles = [createHandle(state, ['size'], function(bounds)
				{
					
					var fixed = mxUtils.getValue(this.state.style, 'fixedSize', '0') != '0';
					var size = parseFloat(mxUtils.getValue(this.state.style, 'size', ProcessShape.prototype.size));
					
					return (fixed) ? new mxPoint(bounds.x + size, bounds.y + bounds.height / 4) : new mxPoint(bounds.x + bounds.width * size, bounds.y + bounds.height / 4);
				}, function(bounds, pt)
				{
					var fixed = mxUtils.getValue(this.state.style, 'fixedSize', '0') != '0';
					var size = (fixed) ? Math.max(0, Math.min(bounds.width * 0.5, (pt.x - bounds.x))) : Math.max(0, Math.min(0.5, (pt.x - bounds.x) / bounds.width));
					this.state.style['size'] = size;
				}, false)];
				
				if (mxUtils.getValue(state.style, mxConstants.STYLE_ROUNDED, false))
				{
					handles.push(createArcHandle(state));
				}
				
				return handles;
			},
			'cross': function(state)
			{
				return [createHandle(state, ['size'], function(bounds)
				{
					var m = Math.min(bounds.width, bounds.height);
					var size = Math.max(0, Math.min(1, mxUtils.getValue(this.state.style, 'size', CrossShape.prototype.size))) * m / 2;

					return new mxPoint(bounds.getCenterX() - size, bounds.getCenterY() - size);
				}, function(bounds, pt)
				{
					var m = Math.min(bounds.width, bounds.height);
					this.state.style['size'] = Math.max(0, Math.min(1, Math.min((Math.max(0, bounds.getCenterY() - pt.y) / m) * 2,
							(Math.max(0, bounds.getCenterX() - pt.x) / m) * 2)));
				})];
			},
			'note': function(state)
			{
				return [createHandle(state, ['size'], function(bounds)
				{
					var size = Math.max(0, Math.min(bounds.width, Math.min(bounds.height, parseFloat(
						mxUtils.getValue(this.state.style, 'size', NoteShape.prototype.size)))));
					
					return new mxPoint(bounds.x + bounds.width - size, bounds.y + size);
				}, function(bounds, pt)
				{
					this.state.style['size'] = Math.round(Math.max(0, Math.min(Math.min(bounds.width, bounds.x + bounds.width - pt.x),
							Math.min(bounds.height, pt.y - bounds.y))));
				})];
			},
			'note2': function(state)
			{
				return [createHandle(state, ['size'], function(bounds)
				{
					var size = Math.max(0, Math.min(bounds.width, Math.min(bounds.height, parseFloat(
						mxUtils.getValue(this.state.style, 'size', NoteShape2.prototype.size)))));
					
					return new mxPoint(bounds.x + bounds.width - size, bounds.y + size);
				}, function(bounds, pt)
				{
					this.state.style['size'] = Math.round(Math.max(0, Math.min(Math.min(bounds.width, bounds.x + bounds.width - pt.x),
							Math.min(bounds.height, pt.y - bounds.y))));
				})];
			},
			'manualInput': function(state)
			{
				var handles = [createHandle(state, ['size'], function(bounds)
				{
					var size = Math.max(0, Math.min(bounds.height, mxUtils.getValue(this.state.style, 'size', ManualInputShape.prototype.size)));
					
					return new mxPoint(bounds.x + bounds.width / 4, bounds.y + size * 3 / 4);
				}, function(bounds, pt)
				{
					this.state.style['size'] = Math.round(Math.max(0, Math.min(bounds.height, (pt.y - bounds.y) * 4 / 3)));
				}, false)];
				
				if (mxUtils.getValue(state.style, mxConstants.STYLE_ROUNDED, false))
				{
					handles.push(createArcHandle(state));
				}
				
				return handles;
			},
			'dataStorage': function(state)
			{
				var handles = [createHandle(state, ['size'], function(bounds)
				{
					var fixed = mxUtils.getValue(this.state.style, 'fixedSize', '0') != '0';
					var size = parseFloat(mxUtils.getValue(this.state.style, 'size', (fixed) ? DataStorageShape.prototype.fixedSize : DataStorageShape.prototype.size));

					return new mxPoint(bounds.x + bounds.width - size * ((fixed) ? 1 : bounds.width), bounds.getCenterY());
				}, function(bounds, pt)
				{
					var fixed = mxUtils.getValue(this.state.style, 'fixedSize', '0') != '0';
					var size = (fixed) ? Math.max(0, Math.min(bounds.width, (bounds.x + bounds.width - pt.x))) : Math.max(0, Math.min(1, (bounds.x + bounds.width - pt.x) / bounds.width));
					
					this.state.style['size'] = size;
				}, false)];

				if (mxUtils.getValue(state.style, mxConstants.STYLE_ROUNDED, false))
				{
					handles.push(createArcHandle(state));
				}

				return handles;
			},
			'callout': function(state)
			{
				var handles = [createHandle(state, ['size', 'position'], function(bounds)
				{
					var size = Math.max(0, Math.min(bounds.height, mxUtils.getValue(this.state.style, 'size', CalloutShape.prototype.size)));
					var position = Math.max(0, Math.min(1, mxUtils.getValue(this.state.style, 'position', CalloutShape.prototype.position)));
					var base = Math.max(0, Math.min(bounds.width, mxUtils.getValue(this.state.style, 'base', CalloutShape.prototype.base)));
					
					return new mxPoint(bounds.x + position * bounds.width, bounds.y + bounds.height - size);
				}, function(bounds, pt)
				{
					var base = Math.max(0, Math.min(bounds.width, mxUtils.getValue(this.state.style, 'base', CalloutShape.prototype.base)));
					this.state.style['size'] = Math.round(Math.max(0, Math.min(bounds.height, bounds.y + bounds.height - pt.y)));
					this.state.style['position'] = Math.round(Math.max(0, Math.min(1, (pt.x - bounds.x) / bounds.width)) * 100) / 100;
				}, false), createHandle(state, ['position2'], function(bounds)
				{
					var position2 = Math.max(0, Math.min(1, mxUtils.getValue(this.state.style, 'position2', CalloutShape.prototype.position2)));

					return new mxPoint(bounds.x + position2 * bounds.width, bounds.y + bounds.height);
				}, function(bounds, pt)
				{
					this.state.style['position2'] = Math.round(Math.max(0, Math.min(1, (pt.x - bounds.x) / bounds.width)) * 100) / 100;
				}, false), createHandle(state, ['base'], function(bounds)
				{
					var size = Math.max(0, Math.min(bounds.height, mxUtils.getValue(this.state.style, 'size', CalloutShape.prototype.size)));
					var position = Math.max(0, Math.min(1, mxUtils.getValue(this.state.style, 'position', CalloutShape.prototype.position)));
					var base = Math.max(0, Math.min(bounds.width, mxUtils.getValue(this.state.style, 'base', CalloutShape.prototype.base)));
					
					return new mxPoint(bounds.x + Math.min(bounds.width, position * bounds.width + base), bounds.y + bounds.height - size);
				}, function(bounds, pt)
				{
					var position = Math.max(0, Math.min(1, mxUtils.getValue(this.state.style, 'position', CalloutShape.prototype.position)));

					this.state.style['base'] = Math.round(Math.max(0, Math.min(bounds.width, pt.x - bounds.x - position * bounds.width)));
				}, false)];
				
				if (mxUtils.getValue(state.style, mxConstants.STYLE_ROUNDED, false))
				{
					handles.push(createArcHandle(state));
				}

				return handles;
			},
			'wedgeCallout': function(state)
			{
				var handles = [createHandle(state, ['tipX', 'tipY'], function(bounds)
				{
					var tip = (this.state.shape != null) ? this.state.shape.getTipOffset() :
						new mxPoint(WedgeCalloutShape.prototype.tipX, WedgeCalloutShape.prototype.tipY);

					return new mxPoint(bounds.getCenterX() + tip.x * bounds.width,
						bounds.getCenterY() + tip.y * bounds.height);
				}, function(bounds, pt)
				{
					var max = WedgeCalloutShape.prototype.maxTipOffset;
					this.state.style['tipX'] = Math.round(1000 * Math.max(-max, Math.min(max,
						(pt.x - bounds.getCenterX()) / Math.max(1, bounds.width)))) / 1000;
					this.state.style['tipY'] = Math.round(1000 * Math.max(-max, Math.min(max,
						(pt.y - bounds.getCenterY()) / Math.max(1, bounds.height)))) / 1000;
				}, false)];

				if (mxUtils.getValue(state.style, mxConstants.STYLE_ROUNDED, false))
				{
					handles.push(createArcHandle(state));
				}

				return handles;
			},
			'internalStorage': function(state)
			{
				var handles = [createHandle(state, ['dx', 'dy'], function(bounds)
				{
					var dx = Math.max(0, Math.min(bounds.width, mxUtils.getValue(this.state.style, 'dx', InternalStorageShape.prototype.dx)));
					var dy = Math.max(0, Math.min(bounds.height, mxUtils.getValue(this.state.style, 'dy', InternalStorageShape.prototype.dy)));

					return new mxPoint(bounds.x + dx, bounds.y + dy);
				}, function(bounds, pt)
				{
					this.state.style['dx'] = Math.round(Math.max(0, Math.min(bounds.width, pt.x - bounds.x)));
					this.state.style['dy'] = Math.round(Math.max(0, Math.min(bounds.height, pt.y - bounds.y)));
				}, false)];
				
				if (mxUtils.getValue(state.style, mxConstants.STYLE_ROUNDED, false))
				{
					handles.push(createArcHandle(state));
				}
				
				return handles;
			},
			'module': function(state)
			{
				var handles = [createHandle(state, ['jettyWidth', 'jettyHeight'], function(bounds)
				{
					var dx = Math.max(0, Math.min(bounds.width, mxUtils.getValue(this.state.style, 'jettyWidth', ModuleShape.prototype.jettyWidth)));
					var dy = Math.max(0, Math.min(bounds.height, mxUtils.getValue(this.state.style, 'jettyHeight', ModuleShape.prototype.jettyHeight)));

					return new mxPoint(bounds.x + dx / 2, bounds.y + dy * 2);
				}, function(bounds, pt)
				{
					this.state.style['jettyWidth'] = Math.round(Math.max(0, Math.min(bounds.width, pt.x - bounds.x)) * 2);
					this.state.style['jettyHeight'] = Math.round(Math.max(0, Math.min(bounds.height, pt.y - bounds.y)) / 2);
				})];
				
				return handles;
			},
			'corner': function(state)
			{
				return [createHandle(state, ['dx', 'dy'], function(bounds)
				{
					var dx = Math.max(0, Math.min(bounds.width, mxUtils.getValue(this.state.style, 'dx', CornerShape.prototype.dx)));
					var dy = Math.max(0, Math.min(bounds.height, mxUtils.getValue(this.state.style, 'dy', CornerShape.prototype.dy)));

					return new mxPoint(bounds.x + dx, bounds.y + dy);
				}, function(bounds, pt)
				{
					this.state.style['dx'] = Math.round(Math.max(0, Math.min(bounds.width, pt.x - bounds.x)));
					this.state.style['dy'] = Math.round(Math.max(0, Math.min(bounds.height, pt.y - bounds.y)));
				}, false)];
			},
			'tee': function(state)
			{
				return [createHandle(state, ['dx', 'dy'], function(bounds)
				{
					var dx = Math.max(0, Math.min(bounds.width, mxUtils.getValue(this.state.style, 'dx', TeeShape.prototype.dx)));
					var dy = Math.max(0, Math.min(bounds.height, mxUtils.getValue(this.state.style, 'dy', TeeShape.prototype.dy)));

					return new mxPoint(bounds.x + (bounds.width + dx) / 2, bounds.y + dy);
				}, function(bounds, pt)
				{
					this.state.style['dx'] = Math.round(Math.max(0, Math.min(bounds.width / 2, (pt.x - bounds.x - bounds.width / 2)) * 2));
					this.state.style['dy'] = Math.round(Math.max(0, Math.min(bounds.height, pt.y - bounds.y)));
				}, false)];
			},
			'singleArrow': createArrowHandleFunction(1),
			'doubleArrow': createArrowHandleFunction(0.5),
			'mxgraph.arrows2.wedgeArrow': createWedgeHandleFunction(20, 20),
			'mxgraph.arrows2.wedgeArrowDashed': createWedgeHandleFunction(20, 20),
			'mxgraph.arrows2.wedgeArrowDashed2': createWedgeHandleFunction(20, 20),
			'folder': function(state)
			{
				return [createHandle(state, ['tabWidth', 'tabHeight'], function(bounds)
				{
					var tw = Math.max(0, Math.min(bounds.width, mxUtils.getValue(this.state.style, 'tabWidth', FolderShape.prototype.tabWidth)));
					var th = Math.max(0, Math.min(bounds.height, mxUtils.getValue(this.state.style, 'tabHeight', FolderShape.prototype.tabHeight)));
					
					if (mxUtils.getValue(this.state.style, 'tabPosition', FolderShape.prototype.tabPosition) == mxConstants.ALIGN_RIGHT)
					{
						tw = bounds.width - tw;
					}
					
					return new mxPoint(bounds.x + tw, bounds.y + th);
				}, function(bounds, pt)
				{
					var tw = Math.max(0, Math.min(bounds.width, pt.x - bounds.x));
					
					if (mxUtils.getValue(this.state.style, 'tabPosition', FolderShape.prototype.tabPosition) == mxConstants.ALIGN_RIGHT)
					{
						tw = bounds.width - tw;
					}
					
					this.state.style['tabWidth'] = Math.round(tw);
					this.state.style['tabHeight'] = Math.round(Math.max(0, Math.min(bounds.height, pt.y - bounds.y)));
				}, false)];
			},
			'document': function(state)
			{
				var handles = [createHandle(state, ['size'], function(bounds)
				{
					var size = Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.state.style, 'size', DocumentShape.prototype.size))));

					return new mxPoint(bounds.x + 3 * bounds.width / 4, bounds.y + (1 - size) * bounds.height);
				}, function(bounds, pt)
				{
					this.state.style['size'] = Math.max(0, Math.min(1, (bounds.y + bounds.height - pt.y) / bounds.height));
				}, false)];

				if (mxUtils.getValue(state.style, mxConstants.STYLE_ROUNDED, false))
				{
					handles.push(createArcHandle(state));
				}

				return handles;
			},
			'tape': function(state)
			{
				var handles = [createHandle(state, ['size'], function(bounds)
				{
					var size = Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.state.style, 'size', TapeShape.prototype.size))));

					return new mxPoint(bounds.getCenterX(), bounds.y + size * bounds.height / 2);
				}, function(bounds, pt)
				{
					this.state.style['size'] = Math.max(0, Math.min(1, ((pt.y - bounds.y) / bounds.height) * 2));
				}, false)];

				if (mxUtils.getValue(state.style, mxConstants.STYLE_ROUNDED, false))
				{
					handles.push(createArcHandle(state));
				}

				return handles;
			},
			'isoCube2' : function(state)
			{
				return [createHandle(state, ['isoAngle'], function(bounds)
				{
					var isoAngle = Math.max(0.01, Math.min(94, parseFloat(mxUtils.getValue(this.state.style, 'isoAngle', IsoCubeShape2.isoAngle)))) * Math.PI / 200 ;
					var isoH = Math.min(bounds.width * Math.tan(isoAngle), bounds.height * 0.5);

					return new mxPoint(bounds.x, bounds.y + isoH);
				}, function(bounds, pt)
				{
					this.state.style['isoAngle'] = Math.max(0, (pt.y - bounds.y) * 50 / bounds.height);
				}, true)];
			},
			'cylinder2' : createCylinderHandleFunction(CylinderShape.prototype.size),
			'cylinder3' : createCylinderHandleFunction(CylinderShape3.prototype.size),
			'offPageConnector': function(state)
			{
				return [createHandle(state, ['size'], function(bounds)
				{
					var size = Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.state.style, 'size', OffPageConnectorShape.prototype.size))));

					return new mxPoint(bounds.getCenterX(), bounds.y + (1 - size) * bounds.height);
				}, function(bounds, pt)
				{
					this.state.style['size'] = Math.max(0, Math.min(1, (bounds.y + bounds.height - pt.y) / bounds.height));
				}, false)];
			},
			'mxgraph.basic.rect': function(state)
			{
				var handles = [Graph.createHandle(state, ['size'], function(bounds)
				{
					var size = Math.max(0, Math.min(bounds.width / 2, bounds.height / 2, parseFloat(mxUtils.getValue(this.state.style, 'size', this.size))));
		
					return new mxPoint(bounds.x + size, bounds.y + size);
				}, function(bounds, pt)
				{
					this.state.style['size'] = Math.round(100 * Math.max(0, Math.min(bounds.height / 2, bounds.width / 2, pt.x - bounds.x))) / 100;
				})];
						
				var handle2 = Graph.createHandle(state, ['indent'], function(bounds)
				{
					var dx2 = Math.max(0, Math.min(100, parseFloat(mxUtils.getValue(this.state.style, 'indent', this.dx2))));
		
					return new mxPoint(bounds.x + bounds.width * 0.75, bounds.y + dx2 * bounds.height / 200);
				}, function(bounds, pt)
				{
					this.state.style['indent'] = Math.round(100 * Math.max(0, Math.min(100, 200 * (pt.y - bounds.y) / bounds.height))) / 100;
				});
				
				handles.push(handle2);
				
				return handles;
			},
			'curvedText': function(state)
			{
				var inset = 10;

				var getYOffset = function(st)
				{
					return (st.shape != null ? st.shape._curveYOffset : 0) || 0;
				};

				return [
					createHandle(state, ['arcStartY'], function(bounds)
					{
						var val = parseFloat(mxUtils.getValue(this.state.style,
							'arcStartY', CurvedTextShape.prototype.arcStartY));
						var yOff = getYOffset(this.state);

						return new mxPoint(bounds.x + inset,
							bounds.y + Math.max(0, Math.min(bounds.height,
							val + yOff)));
					}, function(bounds, pt)
					{
						var yOff = getYOffset(this.state);
						this.state.style['arcStartY'] = Math.round(
							Math.max(0, Math.min(bounds.height,
							pt.y - bounds.y)) - yOff);
					}, false),
					createHandle(state, ['arcMidY'], function(bounds)
					{
						var startVal = parseFloat(mxUtils.getValue(this.state.style,
							'arcStartY', CurvedTextShape.prototype.arcStartY));
						var endVal = parseFloat(mxUtils.getValue(this.state.style,
							'arcEndY', CurvedTextShape.prototype.arcEndY));
						var midOffset = parseFloat(mxUtils.getValue(this.state.style,
							'arcMidY', CurvedTextShape.prototype.arcMidY));
						var chordMidY = (startVal + endVal) / 2;
						var yOff = getYOffset(this.state);

						return new mxPoint(bounds.x + bounds.width / 2 + 10,
							bounds.y + Math.max(0, Math.min(bounds.height,
							chordMidY + midOffset + yOff)));
					}, function(bounds, pt)
					{
						var startVal = parseFloat(mxUtils.getValue(this.state.style,
							'arcStartY', CurvedTextShape.prototype.arcStartY));
						var endVal = parseFloat(mxUtils.getValue(this.state.style,
							'arcEndY', CurvedTextShape.prototype.arcEndY));
						var chordMidY = (startVal + endVal) / 2;
						var yOff = getYOffset(this.state);
						var defaultMid = Math.abs(CurvedTextShape.prototype.arcMidY);
						var maxMid = Math.max(defaultMid,
							Math.min(chordMidY, bounds.height - chordMidY));
						this.state.style['arcMidY'] = Math.round(Math.max(
							-maxMid, Math.min(maxMid,
							pt.y - bounds.y - yOff - chordMidY)));
					}, false),
					createHandle(state, ['arcEndY'], function(bounds)
					{
						var val = parseFloat(mxUtils.getValue(this.state.style,
							'arcEndY', CurvedTextShape.prototype.arcEndY));
						var yOff = getYOffset(this.state);

						return new mxPoint(bounds.x + bounds.width - inset,
							bounds.y + Math.max(0, Math.min(bounds.height,
							val + yOff)));
					}, function(bounds, pt)
					{
						var yOff = getYOffset(this.state);
						this.state.style['arcEndY'] = Math.round(
							Math.max(0, Math.min(bounds.height,
							pt.y - bounds.y)) - yOff);
					}, false)
				];
			},
			'step': createDisplayHandleFunction(StepShape.prototype.size, true, null, true, StepShape.prototype.fixedSize),
			'hexagon': createDisplayHandleFunction(HexagonShape.prototype.size, true, 0.5, true, HexagonShape.prototype.fixedSize),
			'curlyBracket': createDisplayHandleFunction(CurlyBracketShape.prototype.size, false),
			'display': createDisplayHandleFunction(DisplayShape.prototype.size, false),
			'cube': createCubeHandleFunction(1, CubeShape.prototype.size, false),
			'card': createCubeHandleFunction(0.5, CardShape.prototype.size, true),
			'loopLimit': createCubeHandleFunction(0.5, LoopLimitShape.prototype.size, true),
			'trapezoid': createTrapezoidHandleFunction(0.5, TrapezoidShape.prototype.size, TrapezoidShape.prototype.fixedSize),
			'parallelogram': createTrapezoidHandleFunction(1, ParallelogramShape.prototype.size, ParallelogramShape.prototype.fixedSize),
			'zigzag': function(state)
			{
				// Handle at 2nd peak, half sensitivity (factor 3 = 1.5 for 2nd peak * 2 for half)
				return [createHandle(state, ['size'], function(bounds)
				{
					var size = Math.max(5, parseFloat(
						mxUtils.getValue(this.state.style, 'size', ZigzagShape.prototype.size)));

					return new mxPoint(bounds.x + 3 * size, bounds.y);
				}, function(bounds, pt)
				{
					this.state.style['size'] = Math.max(5,
						Math.round((pt.x - bounds.x) / 3));
				}, false)];
			}
		};

		// Exposes custom handles
		Graph.createHandle = createHandle;
		Graph.handleFactory = handleFactory;

		var vertexHandlerCreateCustomHandles = mxVertexHandler.prototype.createCustomHandles;

		mxVertexHandler.prototype.createCustomHandles = function()
		{
			var handles = vertexHandlerCreateCustomHandles.apply(this, arguments);
			
			// Vertices without a geometry have no paint bounds to place the handles
			if (this.graph.isCellRotatable(this.state.cell) &&
				this.state.getPaintBounds() != null)
			// LATER: Make locked state independent of rotatable flag, fix toggle if default is false
			//if (this.graph.isCellResizable(this.state.cell) || this.graph.isCellMovable(this.state.cell))
			{
				var name = this.state.style['shape'];

				if (mxCellRenderer.defaultShapes[name] == null &&
					mxStencilRegistry.getStencil(name) == null)
				{
					name = mxConstants.SHAPE_RECTANGLE;
				}
				else if (this.state.view.graph.isSwimlane(this.state.cell))
				{
					name = mxConstants.SHAPE_SWIMLANE;
				}
				
				var fn = handleFactory[name];
				
				if (fn == null && this.state.shape != null && this.state.shape.isRoundable())
				{
					fn = handleFactory[mxConstants.SHAPE_RECTANGLE];
				}
			
				if (fn != null)
				{
					var temp = fn(this.state);
					
					if (temp != null)
					{
						if (handles == null)
						{
							handles = temp;
						}
						else
						{
							handles = handles.concat(temp);
						}
					}
				}
			}
			
			return handles;
		};

		mxEdgeHandler.prototype.createCustomHandles = function()
		{
			var name = this.state.style['shape'];
			
			if (mxCellRenderer.defaultShapes[name] == null &&
				mxStencilRegistry.getStencil(name) == null)
			{
				name = mxConstants.SHAPE_CONNECTOR;
			}
			
			var fn = handleFactory[name];
			
			if (fn != null)
			{
				return fn(this.state);
			}
			
			return null;
		}
	}
	else
	{
		// Dummy entries to avoid NPE in embed mode
		Graph.createHandle = function() {};
		Graph.handleFactory = {};
	}

	// Autosize for curvedText: measure straight text width and reduce
	// by a portion to account for the arc being longer than its chord
	var origGetPreferredSize = Graph.prototype.getPreferredSizeForCell;

	Graph.prototype.getPreferredSizeForCell = function(cell, textWidth, gridEnabled)
	{
		var style = this.getCellStyle(cell);

		if (style != null && style[mxConstants.STYLE_SHAPE] == 'curvedText')
		{
			var label = this.convertValueToString(cell);

			if (label != null && label.length > 0)
			{
				var fontSize = parseFloat(mxUtils.getValue(style,
					mxConstants.STYLE_FONTSIZE, mxConstants.DEFAULT_FONTSIZE));
				var fontFamily = mxUtils.getValue(style,
					mxConstants.STYLE_FONTFAMILY, mxConstants.DEFAULT_FONTFAMILY);
				var fontStyle = mxUtils.getValue(style,
					mxConstants.STYLE_FONTSTYLE, 0);

				// The label is painted as plain text but getSizeForString
				// measures HTML (innerHTML of an element in the document)
				var size = mxUtils.getSizeForString(mxUtils.htmlEntities(label, false),
					fontSize, fontFamily, null, fontStyle);
				var width = size.width * 0.85;
				var geo = this.model.getGeometry(cell);
				var h = (geo != null) ? geo.height : 60;
				gridEnabled = (gridEnabled != null) ? gridEnabled : this.gridEnabled;

				if (gridEnabled)
				{
					width = this.snap(width + this.gridSize / 2);
				}

				return new mxRectangle(0, 0, Math.max(width,
					2 * fontSize) + 10, h);
			}

			return null;
		}

		return origGetPreferredSize.apply(this, arguments);
	};

	// Forces repaint of curvedText shapes when cell value changes
	var origCheckPlaceholder = mxCellRenderer.prototype.checkPlaceholderStyles;

	mxCellRenderer.prototype.checkPlaceholderStyles = function(state)
	{
		if (state.style != null && state.style[mxConstants.STYLE_SHAPE] == 'curvedText')
		{
			return true;
		}

		return origCheckPlaceholder.apply(this, arguments);
	};

	// Redraws curvedText shape when editing starts/stops
	if (typeof mxCellEditor !== 'undefined')
	{
		var origStartEditing = mxCellEditor.prototype.startEditing;

		mxCellEditor.prototype.startEditing = function(cell, trigger)
		{
			origStartEditing.apply(this, arguments);

			var state = this.graph.view.getState(cell);

			if (state != null && state.style != null &&
				state.style[mxConstants.STYLE_SHAPE] == 'curvedText' &&
				state.shape != null)
			{
				state.shape.redraw();
			}
		};

		var origStopEditing = mxCellEditor.prototype.stopEditing;

		mxCellEditor.prototype.stopEditing = function(cancel)
		{
			var cell = this.editingCell;
			origStopEditing.apply(this, arguments);

			if (cell != null)
			{
				var state = this.graph.view.getState(cell);

				if (state != null && state.style != null &&
					state.style[mxConstants.STYLE_SHAPE] == 'curvedText' &&
					state.shape != null)
				{
					state.shape.redraw();
				}
			}
		};
	}

	 var isoHVector = new mxPoint(1, 0);
	 var isoVVector = new mxPoint(1, 0);
		
	 var alpha1 = mxUtils.toRadians(-30);
		
	 var cos1 = Math.cos(alpha1);
	 var sin1 = Math.sin(alpha1);

	 isoHVector = mxUtils.getRotatedPoint(isoHVector, cos1, sin1);

	 var alpha2 = mxUtils.toRadians(-150);
	 
	 var cos2 = Math.cos(alpha2);
	 var sin2 = Math.sin(alpha2);

	 isoVVector = mxUtils.getRotatedPoint(isoVVector, cos2, sin2);
	
	 mxEdgeStyle.IsometricConnector = function (state, source, target, points, result)
	 {
		var view = state.view;
		var pt = (points != null && points.length > 0) ? points[0] : null;
		var pts = state.absolutePoints;
		var p0 = pts[0];
		var pe = pts[pts.length-1];
		
		if (pt != null)
		{
			pt = view.transformControlPoint(state, pt);
		}
		
		if (p0 == null)
		{
			if (source != null)
			{
				p0 = new mxPoint(source.getCenterX(), source.getCenterY());
			}
		}
		
		if (pe == null)
		{
			if (target != null)
			{
				pe = new mxPoint(target.getCenterX(), target.getCenterY());
			}
		}		
		
		var a1 = isoHVector.x;
		var a2 = isoHVector.y;
		
		var b1 = isoVVector.x;
		var b2 = isoVVector.y;
		
		var elbow = mxUtils.getValue(state.style, 'elbow', 'horizontal') == 'horizontal';
		
		if (pe != null && p0 != null)
		{
			var last = p0;
			
			function isoLineTo(x, y, ignoreFirst)
			{
				var c1 = x - last.x;
				var c2 = y - last.y;

				// Solves for isometric base vectors
				var h = (b2 * c1 - b1 * c2) / (a1 * b2 - a2 * b1);
				var v = (a2 * c1 - a1 * c2) / (a2 * b1 - a1 * b2);
				
				if (elbow)
				{
					if (ignoreFirst)
					{
						last = new mxPoint(last.x + a1 * h, last.y + a2 * h);
						result.push(last);
					}
	
					last = new mxPoint(last.x + b1 * v, last.y + b2 * v);
					result.push(last);
				}
				else
				{
					if (ignoreFirst)
					{
						last = new mxPoint(last.x + b1 * v, last.y + b2 * v);
						result.push(last);
					}

					last = new mxPoint(last.x + a1 * h, last.y + a2 * h);
					result.push(last);
				}
			};

			if (pt == null)
			{
				pt = new mxPoint(p0.x + (pe.x - p0.x) / 2, p0.y + (pe.y - p0.y) / 2);
			}
			
			isoLineTo(pt.x, pt.y, true);
			isoLineTo(pe.x, pe.y, false);
		}
	 };

	 mxStyleRegistry.putValue('isometricEdgeStyle', mxEdgeStyle.IsometricConnector);
	
	 var graphCreateEdgeHandler = Graph.prototype.createEdgeHandler;
	 Graph.prototype.createEdgeHandler = function(state, edgeStyle)
	 {
	 	if (edgeStyle == mxEdgeStyle.IsometricConnector)
	 	{
	 		var handler = new mxElbowEdgeHandler(state);
	 		handler.snapToTerminals = false;
	 		
	 		return handler;
	 	}
	 	
	 	return graphCreateEdgeHandler.apply(this, arguments);
	 };

	 // Isometric routes keep the angle of their segments at the ends, so the
	 // orthogonal style does not apply to them (see StyleFormatPanel.addEffects)
	 var graphIsOrthogonal = Graph.prototype.isOrthogonal;
	 Graph.prototype.isOrthogonal = function(edge)
	 {
	 	return graphIsOrthogonal.apply(this, arguments) &&
	 		this.view.getEdgeStyle(edge) != mxEdgeStyle.IsometricConnector;
	 };

	 // Removes duplicate waypoints of isometric routes as they are computed
	 var mxGraphViewIsDuplicatePointsRemoved = mxGraphView.prototype.isDuplicatePointsRemoved;
	 mxGraphView.prototype.isDuplicatePointsRemoved = function(state, edgeStyle, points)
	 {
	 	return edgeStyle == mxEdgeStyle.IsometricConnector ||
	 		mxGraphViewIsDuplicatePointsRemoved.apply(this, arguments);
	 };

	// Defines connection points for all shapes
	IsoRectangleShape.prototype.constraints = [];
	
	IsoCubeShape.prototype.getConstraints = function(style, w, h)
	{
		var constr = [];
		var tan30 = Math.tan(mxUtils.toRadians(30));
		var tan30Dx = (0.5 - tan30) / 2;
		var m = Math.min(w, h / (0.5 + tan30));
		// The cube is centred and sized from the width, or from the height if it
		// is less than 1.08 times the width: anchored to the middle with offsets
		// from its size, so edges follow a resize that keeps the side it is
		// sized from
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0.5), false, null, -0.5 * m, -0.25 * m));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0.5), false, null, 0, (tan30Dx - 0.5) * m));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0.5), false, null, 0.5 * m, -0.25 * m));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0.5), false, null, 0.5 * m, 0.25 * m));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0.5), false, null, 0, (0.5 - tan30Dx) * m));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0.5), false, null, -0.5 * m, 0.25 * m));

		return (constr);
	};

	IsoCubeShape2.prototype.getConstraints = function(style, w, h)
	{
		var constr = [];
		var isoAngle = Math.max(0.01, Math.min(94, parseFloat(mxUtils.getValue(this.style, 'isoAngle', this.isoAngle)))) * Math.PI / 200 ;
		var isoH = Math.min(w * Math.tan(isoAngle), h * 0.5);
		// The iso height is drawn from the width: anchored to the nearest side with
		// the iso height as offset, so edges follow a resize that keeps the width
		// (eg. a taller cube). An iso height that is cut off at half the height
		// puts the corners in the middle, where they stay while it is cut off.
		var fy = (isoH == h * 0.5) ? 0.5 : 0;
		var dy = (isoH == h * 0.5) ? 0 : isoH;
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0), false));
		constr.push(new mxConnectionConstraint(new mxPoint(1, fy), false, null, 0, dy));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0.5), false));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 1 - fy), false, null, 0, -dy));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 1), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 1 - fy), false, null, 0, -dy));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0.5), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0, fy), false, null, 0, dy));

		return (constr);
	}
	
	CalloutShape.prototype.getConstraints = function(style, w, h)
	{
		var constr = [];
		var s = Math.max(0, Math.min(h, parseFloat(mxUtils.getValue(this.style, 'size', this.size))));
		var p2 = Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'position2', this.position2))));
		p2 = isNaN(p2) ? this.position2 : p2;
		
		// Relative points with the fixed pointer size as offset, so edges follow
		// a resize
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0.25, 0), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0.75, 0), false));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0), false));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0.5), false, null, 0, -s * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 1), false, null, 0, -s));
		constr.push(new mxConnectionConstraint(new mxPoint(p2, 1), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 1), false, null, 0, -s));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0.5), false, null, 0, -s * 0.5));

		return (constr);
	};
	
	mxRectangleShape.prototype.constraints = [new mxConnectionConstraint(new mxPoint(0, 0), true),
											  new mxConnectionConstraint(new mxPoint(0.25, 0), true),
	                                          new mxConnectionConstraint(new mxPoint(0.5, 0), true),
	                                          new mxConnectionConstraint(new mxPoint(0.75, 0), true),
	                                          new mxConnectionConstraint(new mxPoint(1, 0), true),
	        	              		 new mxConnectionConstraint(new mxPoint(0, 0.25), true),
	        	              		 new mxConnectionConstraint(new mxPoint(0, 0.5), true),
	        	              		 new mxConnectionConstraint(new mxPoint(0, 0.75), true),
	        	            		 new mxConnectionConstraint(new mxPoint(1, 0.25), true),
	        	            		 new mxConnectionConstraint(new mxPoint(1, 0.5), true),
	        	            		 new mxConnectionConstraint(new mxPoint(1, 0.75), true),
	        	            		 new mxConnectionConstraint(new mxPoint(0, 1), true),
	        	            		 new mxConnectionConstraint(new mxPoint(0.25, 1), true),
	        	            		 new mxConnectionConstraint(new mxPoint(0.5, 1), true),
	        	            		 new mxConnectionConstraint(new mxPoint(0.75, 1), true),
	        	            		 new mxConnectionConstraint(new mxPoint(1, 1), true)];
	mxEllipse.prototype.constraints = [new mxConnectionConstraint(new mxPoint(0, 0), true), new mxConnectionConstraint(new mxPoint(1, 0), true),
	                                   new mxConnectionConstraint(new mxPoint(0, 1), true), new mxConnectionConstraint(new mxPoint(1, 1), true),
	                                   new mxConnectionConstraint(new mxPoint(0.5, 0), true), new mxConnectionConstraint(new mxPoint(0.5, 1), true),
	          	              		   new mxConnectionConstraint(new mxPoint(0, 0.5), true), new mxConnectionConstraint(new mxPoint(1, 0.5))];
	PartialRectangleShape.prototype.constraints = mxRectangleShape.prototype.constraints;
	mxImageShape.prototype.constraints = mxRectangleShape.prototype.constraints;
	mxSwimlane.prototype.constraints = mxRectangleShape.prototype.constraints;
	PlusShape.prototype.constraints = mxRectangleShape.prototype.constraints;
	mxLabel.prototype.constraints = mxRectangleShape.prototype.constraints;
	GitTagShape.prototype.constraints = mxRectangleShape.prototype.constraints;
	WedgeCalloutShape.prototype.constraints = mxRectangleShape.prototype.constraints;
	MindmapBangShape.prototype.constraints = mxEllipse.prototype.constraints;
	OddShape.prototype.constraints = mxEllipse.prototype.constraints;
	SmileyFaceShape.prototype.constraints = mxEllipse.prototype.constraints;
	
	NoteShape.prototype.getConstraints = function(style, w, h)
	{
		var constr = [];
		var s = Math.max(0, Math.min(w, Math.min(h, parseFloat(mxUtils.getValue(this.style, 'size', this.size)))));
		
		// Relative points with the fixed fold size as offset, so edges follow a
		// resize
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0), false, null, -s * 0.5, 0));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0), false, null, -s, 0));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0), false, null, -s * 0.5, s * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0), false, null, 0, s));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0.5), false, null, 0, s * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 1), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 1), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 1), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0.5), false));
		
		if (w >= s * 2)
		{
			constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0), false));
		}

		return (constr);
	};
	
	CardShape.prototype.getConstraints = function(style, w, h)
	{
		var constr = [];
		var s = Math.max(0, Math.min(w, Math.min(h, parseFloat(mxUtils.getValue(this.style, 'size', this.size)))));
		
		// Relative points with the fixed corner size as offset, so edges follow a
		// resize
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0), false, null, s * 0.5, 0));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0), false, null, s, 0));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0), false, null, s * 0.5, s * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0), false, null, 0, s));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0.5), false, null, 0, s * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 1), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 1), false));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 1), false));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0.5), false));
		
		if (w >= s * 2)
		{
			constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0), false));
		}

		return (constr);
	};
	
	CubeShape.prototype.getConstraints = function(style, w, h)
	{
		var constr = [];
		var s = Math.max(0, Math.min(w, Math.min(h, parseFloat(mxUtils.getValue(this.style, 'size', this.size)))));
		
		// Relative points with the fixed depth as offset, so edges follow a resize
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0), false, null, -s * 0.5, 0));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0), false, null, -s, 0));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0), false, null, -s * 0.5, s * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0), false, null, 0, s));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0.5), false, null, 0, s * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 1), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 1), false, null, s * 0.5, 0));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 1), false, null, s, 0));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 1), false, null, s * 0.5, -s * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 1), false, null, 0, -s));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0.5), false, null, 0, -s * 0.5));
		
		return (constr);
	};
	
	CylinderShape3.prototype.getConstraints = function(style, w, h)
	{
		var constr = [];
		var s = Math.max(0, Math.min(h, parseFloat(mxUtils.getValue(this.style, 'size', this.size))));
		
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0.5), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 1), false));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0.5), false));
		
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0), false, null, 0, s));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0), false, null, 0, s));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 1), false, null, 0, -s));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 1), false, null, 0, -s));
		
		// Relative points with the fixed size as offset, so edges follow a resize
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0.25), false, null, 0, s * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0.25), false, null, 0, s * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0.75), false, null, 0, -s * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0.75), false, null, 0, -s * 0.5));

		constr.push(new mxConnectionConstraint(new mxPoint(0.145, 0), false, null, 0, s * 0.29));
		constr.push(new mxConnectionConstraint(new mxPoint(0.855, 0), false, null, 0, s * 0.29));
		constr.push(new mxConnectionConstraint(new mxPoint(0.855, 1), false, null, 0, -s * 0.29));
		constr.push(new mxConnectionConstraint(new mxPoint(0.145, 1), false, null, 0, -s * 0.29));
		
		return (constr);
	};
	
	FolderShape.prototype.getConstraints = function(style, w, h)
	{
		var constr = [];
		var dx = Math.max(0, Math.min(w, parseFloat(mxUtils.getValue(this.style, 'tabWidth', this.tabWidth))));
		var dy = Math.max(0, Math.min(h, parseFloat(mxUtils.getValue(this.style, 'tabHeight', this.tabHeight))));
		var tp = mxUtils.getValue(this.style, 'tabPosition', this.tabPosition);

		if (tp == 'left')
		{
			constr.push(new mxConnectionConstraint(new mxPoint(0, 0), false));
			constr.push(new mxConnectionConstraint(new mxPoint(0, 0), false, null, dx * 0.5, 0));
			constr.push(new mxConnectionConstraint(new mxPoint(0, 0), false, null, dx, 0));
			constr.push(new mxConnectionConstraint(new mxPoint(0, 0), false, null, dx, dy));
			constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0), false, null, dx * 0.5, dy));
		}
		else
		{
			// Relative points with the fixed tab size as offsets, so edges follow
			// a resize
			constr.push(new mxConnectionConstraint(new mxPoint(1, 0), false));
			constr.push(new mxConnectionConstraint(new mxPoint(1, 0), false, null, -dx * 0.5, 0));
			constr.push(new mxConnectionConstraint(new mxPoint(1, 0), false, null, -dx, 0));
			constr.push(new mxConnectionConstraint(new mxPoint(1, 0), false, null, -dx, dy));
			constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0), false, null, -dx * 0.5, dy));
		}
		
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0), false, null, 0, dy));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0.25), false, null, 0, dy * 0.75));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0.5), false, null, 0, dy * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0.75), false, null, 0, dy * 0.25));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 1), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0), false, null, 0, dy));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0.25), false, null, 0, dy * 0.75));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0.5), false, null, 0, dy * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0.75), false, null, 0, dy * 0.25));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 1), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0.25, 1), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 1), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0.75, 1), false));

		return (constr);
	}

	InternalStorageShape.prototype.constraints = mxRectangleShape.prototype.constraints;
	DataStorageShape.prototype.constraints = mxRectangleShape.prototype.constraints;
	TapeDataShape.prototype.constraints = mxEllipse.prototype.constraints;
	OrEllipseShape.prototype.constraints = mxEllipse.prototype.constraints;
	SumEllipseShape.prototype.constraints = mxEllipse.prototype.constraints;
	LineEllipseShape.prototype.constraints = mxEllipse.prototype.constraints;
	ManualInputShape.prototype.constraints = mxRectangleShape.prototype.constraints;
	DelayShape.prototype.constraints = mxRectangleShape.prototype.constraints;

	DisplayShape.prototype.getConstraints = function(style, w, h)
	{
		var constr = [];
		var dx = Math.min(w, h / 2);
		var size = parseFloat(mxUtils.getValue(this.style, 'size', this.size));
		var s = Math.min(w - dx, Math.max(0, (isNaN(size)) ? this.size : size) * w);
		// The left end is a fraction of the width, the curved right end follows
		// the height: anchored to the right side, so edges follow a resize that
		// keeps the height (eg. a longer label). Ends that are cut off stay
		// where they are cut off while they are: a curve as wide as the shape
		// starts at the left side and a left end at the start of the curve.
		var cx = (dx < w) ? 1 : 0;
		var cdx = (dx < w) ? -dx : 0;
		var sx = (s < w - dx) ? s / w : cx;
		var ox = (s < w - dx) ? 0 : cdx;
		
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0.5), false, null));
		constr.push(new mxConnectionConstraint(new mxPoint(sx, 0), false, null, ox, 0));
		constr.push(new mxConnectionConstraint(new mxPoint((sx + cx) * 0.5, 0), false, null, (ox + cdx) * 0.5, 0));
		constr.push(new mxConnectionConstraint(new mxPoint(cx, 0), false, null, cdx, 0));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0.5), false, null));
		constr.push(new mxConnectionConstraint(new mxPoint(cx, 1), false, null, cdx, 0));
		constr.push(new mxConnectionConstraint(new mxPoint((sx + cx) * 0.5, 1), false, null, (ox + cdx) * 0.5, 0));
		constr.push(new mxConnectionConstraint(new mxPoint(sx, 1), false, null, ox, 0));
		
		return (constr);
	};
	
	ModuleShape.prototype.getConstraints = function(style, w, h)
	{
		var x0 = parseFloat(mxUtils.getValue(style, 'jettyWidth', ModuleShape.prototype.jettyWidth)) / 2;
		var dy = parseFloat(mxUtils.getValue(style, 'jettyHeight', ModuleShape.prototype.jettyHeight));
		var constr = [new mxConnectionConstraint(new mxPoint(0, 0), false, null, x0),
			new mxConnectionConstraint(new mxPoint(0.25, 0), true),
			new mxConnectionConstraint(new mxPoint(0.5, 0), true),
			new mxConnectionConstraint(new mxPoint(0.75, 0), true),
			new mxConnectionConstraint(new mxPoint(1, 0), true),
			new mxConnectionConstraint(new mxPoint(1, 0.25), true),
			new mxConnectionConstraint(new mxPoint(1, 0.5), true),
			new mxConnectionConstraint(new mxPoint(1, 0.75), true),
			new mxConnectionConstraint(new mxPoint(0, 1), false, null, x0),
			new mxConnectionConstraint(new mxPoint(0.25, 1), true),
			new mxConnectionConstraint(new mxPoint(0.5, 1), true),
			new mxConnectionConstraint(new mxPoint(0.75, 1), true),
			new mxConnectionConstraint(new mxPoint(1, 1), true),
			new mxConnectionConstraint(new mxPoint(0, 0), false, null, 0, Math.min(h - 0.5 * dy, 1.5 * dy)),
			new mxConnectionConstraint(new mxPoint(0, 0), false, null, 0, Math.min(h - 0.5 * dy, 3.5 * dy))];
		
		if (h > 5 * dy)
		{
			constr.push(new mxConnectionConstraint(new mxPoint(0, 0.75), false, null, x0));
		}
		
		if (h > 8 * dy)
		{
			constr.push(new mxConnectionConstraint(new mxPoint(0, 0.5), false, null, x0));
		}
		
		if (h > 15 * dy)
		{
			constr.push(new mxConnectionConstraint(new mxPoint(0, 0.25), false, null, x0));
		}
		
		return constr;
	};
	
	LoopLimitShape.prototype.constraints = mxRectangleShape.prototype.constraints;
	OffPageConnectorShape.prototype.constraints = mxRectangleShape.prototype.constraints;
	mxCylinder.prototype.constraints = [new mxConnectionConstraint(new mxPoint(0.15, 0.05), false),
                                        new mxConnectionConstraint(new mxPoint(0.5, 0), true),
                                        new mxConnectionConstraint(new mxPoint(0.85, 0.05), false),
      	              		 new mxConnectionConstraint(new mxPoint(0, 0.3), true),
      	              		 new mxConnectionConstraint(new mxPoint(0, 0.5), true),
      	              		 new mxConnectionConstraint(new mxPoint(0, 0.7), true),
      	            		 new mxConnectionConstraint(new mxPoint(1, 0.3), true),
      	            		 new mxConnectionConstraint(new mxPoint(1, 0.5), true),
      	            		 new mxConnectionConstraint(new mxPoint(1, 0.7), true),
      	            		 new mxConnectionConstraint(new mxPoint(0.15, 0.95), false),
      	            		 new mxConnectionConstraint(new mxPoint(0.5, 1), true),
      	            		 new mxConnectionConstraint(new mxPoint(0.85, 0.95), false)];
	UmlActorShape.prototype.constraints = [new mxConnectionConstraint(new mxPoint(0.25, 0.1), false),
	                                          new mxConnectionConstraint(new mxPoint(0.5, 0), false),
	                                          new mxConnectionConstraint(new mxPoint(0.75, 0.1), false),
	        	              		 new mxConnectionConstraint(new mxPoint(0, 1/3), false),
	        	              		 new mxConnectionConstraint(new mxPoint(0, 1), false),
	        	            		 new mxConnectionConstraint(new mxPoint(1, 1/3), false),
	        	            		 new mxConnectionConstraint(new mxPoint(1, 1), false),
	        	            		 new mxConnectionConstraint(new mxPoint(0.5, 0.5), false)];
	ComponentShape.prototype.constraints = [new mxConnectionConstraint(new mxPoint(0.25, 0), true),
	                                          new mxConnectionConstraint(new mxPoint(0.5, 0), true),
	                                          new mxConnectionConstraint(new mxPoint(0.75, 0), true),
	        	              		 new mxConnectionConstraint(new mxPoint(0, 0.3), true),
	        	              		 new mxConnectionConstraint(new mxPoint(0, 0.7), true),
	        	            		 new mxConnectionConstraint(new mxPoint(1, 0.25), true),
	        	            		 new mxConnectionConstraint(new mxPoint(1, 0.5), true),
	        	            		 new mxConnectionConstraint(new mxPoint(1, 0.75), true),
	        	            		 new mxConnectionConstraint(new mxPoint(0.25, 1), true),
	        	            		 new mxConnectionConstraint(new mxPoint(0.5, 1), true),
	        	            		 new mxConnectionConstraint(new mxPoint(0.75, 1), true)];
	mxActor.prototype.constraints = [new mxConnectionConstraint(new mxPoint(0.5, 0), true),
   	              		 new mxConnectionConstraint(new mxPoint(0.25, 0.2), false),
   	              		 new mxConnectionConstraint(new mxPoint(0.1, 0.5), false),
   	              		 new mxConnectionConstraint(new mxPoint(0, 0.75), true),
   	            		 new mxConnectionConstraint(new mxPoint(0.75, 0.25), false),
   	            		 new mxConnectionConstraint(new mxPoint(0.9, 0.5), false),
   	            		 new mxConnectionConstraint(new mxPoint(1, 0.75), true),
   	            		 new mxConnectionConstraint(new mxPoint(0.25, 1), true),
   	            		 new mxConnectionConstraint(new mxPoint(0.5, 1), true),
   	            		 new mxConnectionConstraint(new mxPoint(0.75, 1), true)];
	SwitchShape.prototype.constraints = [new mxConnectionConstraint(new mxPoint(0, 0), false),
                                         new mxConnectionConstraint(new mxPoint(0.5, 0.25), false),
                                         new mxConnectionConstraint(new mxPoint(1, 0), false),
			       	              		 new mxConnectionConstraint(new mxPoint(0.25, 0.5), false),
			       	              		 new mxConnectionConstraint(new mxPoint(0.75, 0.5), false),
			       	              		 new mxConnectionConstraint(new mxPoint(0, 1), false),
			       	            		 new mxConnectionConstraint(new mxPoint(0.5, 0.75), false),
			       	            		 new mxConnectionConstraint(new mxPoint(1, 1), false)];
	TapeShape.prototype.constraints = [new mxConnectionConstraint(new mxPoint(0, 0.35), false),
	                                   new mxConnectionConstraint(new mxPoint(0, 0.5), false),
	                                   new mxConnectionConstraint(new mxPoint(0, 0.65), false),
	                                   new mxConnectionConstraint(new mxPoint(1, 0.35), false),
		                                new mxConnectionConstraint(new mxPoint(1, 0.5), false),
		                                new mxConnectionConstraint(new mxPoint(1, 0.65), false),
										new mxConnectionConstraint(new mxPoint(0.25, 1), false),
										new mxConnectionConstraint(new mxPoint(0.75, 0), false)];
	StepShape.prototype.constraints = [new mxConnectionConstraint(new mxPoint(0.25, 0), true),
									new mxConnectionConstraint(new mxPoint(0.5, 0), true),
									new mxConnectionConstraint(new mxPoint(0.75, 0), true),
									new mxConnectionConstraint(new mxPoint(0.25, 1), true),
									new mxConnectionConstraint(new mxPoint(0.5, 1), true),
									new mxConnectionConstraint(new mxPoint(0.75, 1), true),
									new mxConnectionConstraint(new mxPoint(0, 0.25), true),
									new mxConnectionConstraint(new mxPoint(0, 0.5), true),
									new mxConnectionConstraint(new mxPoint(0, 0.75), true),
									new mxConnectionConstraint(new mxPoint(1, 0.25), true),
									new mxConnectionConstraint(new mxPoint(1, 0.5), true),
									new mxConnectionConstraint(new mxPoint(1, 0.75), true)];
	mxLine.prototype.constraints = [new mxConnectionConstraint(new mxPoint(0, 0.5), false),
	                                new mxConnectionConstraint(new mxPoint(0.25, 0.5), false),
	                                new mxConnectionConstraint(new mxPoint(0.75, 0.5), false),
									new mxConnectionConstraint(new mxPoint(1, 0.5), false)];
	LollipopShape.prototype.constraints = [new mxConnectionConstraint(new mxPoint(0.5, 0), false),
										new mxConnectionConstraint(new mxPoint(0.5, 1), false)];
	mxDoubleEllipse.prototype.constraints = mxEllipse.prototype.constraints;
	mxRhombus.prototype.constraints = mxEllipse.prototype.constraints;
	mxTriangle.prototype.constraints = [new mxConnectionConstraint(new mxPoint(0, 0.25), true),
	                                    new mxConnectionConstraint(new mxPoint(0, 0.5), true),
	                                   new mxConnectionConstraint(new mxPoint(0, 0.75), true),
	                                   new mxConnectionConstraint(new mxPoint(0.5, 0), true),
	                                   new mxConnectionConstraint(new mxPoint(0.5, 1), true),
	                                   new mxConnectionConstraint(new mxPoint(1, 0.5), true)];
	mxHexagon.prototype.constraints = [new mxConnectionConstraint(new mxPoint(0.375, 0), true),
	                                    new mxConnectionConstraint(new mxPoint(0.5, 0), true),
	                                   new mxConnectionConstraint(new mxPoint(0.625, 0), true),
	                                   new mxConnectionConstraint(new mxPoint(0, 0.25), true),
	                                   new mxConnectionConstraint(new mxPoint(0, 0.5), true),
	                                   new mxConnectionConstraint(new mxPoint(0, 0.75), true),
	                                   new mxConnectionConstraint(new mxPoint(1, 0.25), true),
	                                   new mxConnectionConstraint(new mxPoint(1, 0.5), true),
	                                   new mxConnectionConstraint(new mxPoint(1, 0.75), true),
	                                   new mxConnectionConstraint(new mxPoint(0.375, 1), true),
	                                    new mxConnectionConstraint(new mxPoint(0.5, 1), true),
	                                   new mxConnectionConstraint(new mxPoint(0.625, 1), true)];
	mxCloud.prototype.constraints = [new mxConnectionConstraint(new mxPoint(0.25, 0.25), false),
	                                 new mxConnectionConstraint(new mxPoint(0.4, 0.1), false),
	                                 new mxConnectionConstraint(new mxPoint(0.16, 0.55), false),
	                                 new mxConnectionConstraint(new mxPoint(0.07, 0.4), false),
	                                 new mxConnectionConstraint(new mxPoint(0.31, 0.8), false),
	                                 new mxConnectionConstraint(new mxPoint(0.13, 0.77), false),
	                                 new mxConnectionConstraint(new mxPoint(0.8, 0.8), false),
	                                 new mxConnectionConstraint(new mxPoint(0.55, 0.95), false),
	                                 new mxConnectionConstraint(new mxPoint(0.875, 0.5), false),
	                                 new mxConnectionConstraint(new mxPoint(0.96, 0.7), false),
	                                 new mxConnectionConstraint(new mxPoint(0.625, 0.2), false),
	                                 new mxConnectionConstraint(new mxPoint(0.88, 0.25), false)];
	ParallelogramShape.prototype.constraints = mxRectangleShape.prototype.constraints;
	TrapezoidShape.prototype.constraints = mxRectangleShape.prototype.constraints;
	DocumentShape.prototype.constraints = [new mxConnectionConstraint(new mxPoint(0.25, 0), true),
	                                          new mxConnectionConstraint(new mxPoint(0.5, 0), true),
	                                          new mxConnectionConstraint(new mxPoint(0.75, 0), true),
	        	              		 new mxConnectionConstraint(new mxPoint(0, 0.25), true),
	        	              		 new mxConnectionConstraint(new mxPoint(0, 0.5), true),
	        	              		 new mxConnectionConstraint(new mxPoint(0, 0.75), true),
	        	            		 new mxConnectionConstraint(new mxPoint(1, 0.25), true),
	        	            		 new mxConnectionConstraint(new mxPoint(1, 0.5), true),
	        	            		 new mxConnectionConstraint(new mxPoint(1, 0.75), true)];
	mxArrow.prototype.constraints = null;

	TeeShape.prototype.getConstraints = function(style, w, h)
	{
		var constr = [];
		var dx = Math.max(0, Math.min(w, parseFloat(mxUtils.getValue(this.style, 'dx', this.dx))));
		var dy = Math.max(0, Math.min(h, parseFloat(mxUtils.getValue(this.style, 'dy', this.dy))));
		
		// Relative points with the fixed bar sizes as offsets, so edges follow a
		// resize
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0), false));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0), false));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0), false, null, 0, dy * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0), false, null, 0, dy));
		constr.push(new mxConnectionConstraint(new mxPoint(0.75, 0), false, null, dx * 0.25, dy));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0), false, null, dx * 0.5, dy));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0.5), false, null, dx * 0.5, dy * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 1), false, null, dx * 0.5, 0));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 1), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 1), false, null, -dx * 0.5, 0));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0.5), false, null, -dx * 0.5, dy * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0), false, null, -dx * 0.5, dy));
		constr.push(new mxConnectionConstraint(new mxPoint(0.25, 0), false, null, -dx * 0.25, dy));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0), false, null, 0, dy));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0), false, null, 0, dy * 0.5));
		
		return (constr);
	};

	CornerShape.prototype.getConstraints = function(style, w, h)
	{
		var constr = [];
		var dx = Math.max(0, Math.min(w, parseFloat(mxUtils.getValue(this.style, 'dx', this.dx))));
		var dy = Math.max(0, Math.min(h, parseFloat(mxUtils.getValue(this.style, 'dy', this.dy))));
		
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0), false));
		// Relative points with the fixed bar sizes as offsets, so edges follow a
		// resize
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0), false));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0), false, null, 0, dy * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0), false, null, 0, dy));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0), false, null, dx * 0.5, dy));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0), false, null, dx, dy));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0.5), false, null, dx, dy * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 1), false, null, dx, 0));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 1), false, null, dx * 0.5, 0));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0.5), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 1), false));
		
		return (constr);
	};

	CrossbarShape.prototype.constraints = [new mxConnectionConstraint(new mxPoint(0, 0), false),
        new mxConnectionConstraint(new mxPoint(0, 0.5), false),
        new mxConnectionConstraint(new mxPoint(0, 1), false),
        new mxConnectionConstraint(new mxPoint(0.25, 0.5), false),
        new mxConnectionConstraint(new mxPoint(0.5, 0.5), false),
        new mxConnectionConstraint(new mxPoint(0.75, 0.5), false),
        new mxConnectionConstraint(new mxPoint(1, 0), false),
        new mxConnectionConstraint(new mxPoint(1, 0.5), false),
        new mxConnectionConstraint(new mxPoint(1, 1), false)];

	SingleArrowShape.prototype.getConstraints = function(style, w, h)
	{
		var constr = [];
		// Arrow width and size are fractions of the size: relative points, so
		// edges follow a resize
		var fw = Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'arrowWidth', this.arrowWidth))));
		var fs = Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'arrowSize', this.arrowSize))));
		fw = isNaN(fw) ? this.arrowWidth : fw;
		fs = isNaN(fs) ? this.arrowSize : fs;
		var at = (1 - fw) / 2;
		
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0.5), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0, at), false));
		constr.push(new mxConnectionConstraint(new mxPoint((1 - fs) * 0.5, at), false));
		constr.push(new mxConnectionConstraint(new mxPoint(1 - fs, 0), false));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0.5), false));
		constr.push(new mxConnectionConstraint(new mxPoint(1 - fs, 1), false));
		constr.push(new mxConnectionConstraint(new mxPoint((1 - fs) * 0.5, 1 - at), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 1 - at), false));
		
		return (constr);
	};
	
	DoubleArrowShape.prototype.getConstraints = function(style, w, h)
	{
		var constr = [];
		// Arrow width and size are fractions of the size: relative points, so
		// edges follow a resize
		var fw = Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'arrowWidth', SingleArrowShape.prototype.arrowWidth))));
		var fs = Math.max(0, Math.min(1, parseFloat(mxUtils.getValue(this.style, 'arrowSize', SingleArrowShape.prototype.arrowSize))));
		fw = isNaN(fw) ? SingleArrowShape.prototype.arrowWidth : fw;
		fs = isNaN(fs) ? SingleArrowShape.prototype.arrowSize : fs;
		var at = (1 - fw) / 2;
		
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0.5), false));
		constr.push(new mxConnectionConstraint(new mxPoint(fs, 0), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, at), false));
		constr.push(new mxConnectionConstraint(new mxPoint(1 - fs, 0), false));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0.5), false));
		constr.push(new mxConnectionConstraint(new mxPoint(1 - fs, 1), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 1 - at), false));
		constr.push(new mxConnectionConstraint(new mxPoint(fs, 1), false));
		
		return (constr);
	};
	
	CrossShape.prototype.getConstraints = function(style, w, h)
	{
		var constr = [];
		var m = Math.min(h, w);
		var size = Math.max(0, Math.min(m, m * parseFloat(mxUtils.getValue(this.style, 'size', this.size))));
		// The arms are centred and as thick as a fraction of the smaller side:
		// anchored to the middle lines with offsets from the thickness, so edges
		// follow a resize that keeps the smaller side (eg. longer arms)
		var s = size * 0.5;
		
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0.25), false, null, -s, -s * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0), false, null, -s, 0));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0), false, null, s, 0));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0.25), false, null, s, -s * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0.5), false, null, s, -s));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0.75), false, null, -s, s * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 1), false, null, -s, 0));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 1), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 1), false, null, s, 0));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0.75), false, null, s, s * 0.5));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0.5), false, null, s, s));
		constr.push(new mxConnectionConstraint(new mxPoint(0.75, 0.5), false, null, s * 0.5, -s));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0.5), false, null, 0, -s));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0.5), false));
		constr.push(new mxConnectionConstraint(new mxPoint(1, 0.5), false, null, 0, s));
		constr.push(new mxConnectionConstraint(new mxPoint(0.75, 0.5), false, null, s * 0.5, s));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0.5), false, null, -s, s));
		constr.push(new mxConnectionConstraint(new mxPoint(0.25, 0.5), false, null, -s * 0.5, -s));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0.5), false, null, 0, -s));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0.5), false));
		constr.push(new mxConnectionConstraint(new mxPoint(0, 0.5), false, null, 0, s));
		constr.push(new mxConnectionConstraint(new mxPoint(0.25, 0.5), false, null, -s * 0.5, s));
		constr.push(new mxConnectionConstraint(new mxPoint(0.5, 0.5), false, null, -s, -s));

		return (constr);
	};
	
	UmlLifeline.prototype.constraints = null;
	OrShape.prototype.constraints = [new mxConnectionConstraint(new mxPoint(0, 0.25), false),
	  	                             new mxConnectionConstraint(new mxPoint(0, 0.5), false),
	  	                             new mxConnectionConstraint(new mxPoint(0, 0.75), false),
	  	                             new mxConnectionConstraint(new mxPoint(1, 0.5), false),
	  	                             new mxConnectionConstraint(new mxPoint(0.7, 0.1), false),
	  	                             new mxConnectionConstraint(new mxPoint(0.7, 0.9), false)];
	XorShape.prototype.constraints = [new mxConnectionConstraint(new mxPoint(0.175, 0.25), false),
	  	                             new mxConnectionConstraint(new mxPoint(0.25, 0.5), false),
	  	                             new mxConnectionConstraint(new mxPoint(0.175, 0.75), false),
	  	                             new mxConnectionConstraint(new mxPoint(1, 0.5), false),
	  	                             new mxConnectionConstraint(new mxPoint(0.7, 0.1), false),
	  	                             new mxConnectionConstraint(new mxPoint(0.7, 0.9), false)];
	RequiredInterfaceShape.prototype.constraints = [new mxConnectionConstraint(new mxPoint(0, 0.5), false),
          new mxConnectionConstraint(new mxPoint(1, 0.5), false)];
	ProvidedRequiredInterfaceShape.prototype.constraints = [new mxConnectionConstraint(new mxPoint(0, 0.5), false),
        new mxConnectionConstraint(new mxPoint(1, 0.5), false)];
})();

;
  return { mxConstants, mxObjectIdentity, mxDictionary, mxPoint, mxRectangle, mxUtils, mxEventObject, mxEventSource, mxUrlConverter, mxAbstractCanvas2D, mxShape, mxActor, mxRectangleShape, mxPolyline, mxCylinder, mxStencil, mxStencilRegistry, mxMarker, mxArrow, mxArrowConnector, mxCloud, mxConnector, mxDoubleEllipse, mxEllipse, mxHexagon, mxImageShape, mxLabel, mxLine, mxRhombus, mxSwimlane, mxTriangle, mxPerimeter, mxEdgeStyle, mxStyleRegistry };
}
