const { addFilter } = wp.hooks;
const { Fragment, createElement } = wp.element;
const { InspectorControls } = wp.blockEditor;
const { PanelBody, SelectControl } = wp.components;

function addLanguageAttribute(settings) {
  if (settings.name !== "core/code") return settings;
  settings.attributes = {
    ...settings.attributes,
    language: { type: "string", default: "" },
  };
  return settings;
}
addFilter("blocks.registerBlockType", "cbls/add-language-attribute", addLanguageAttribute);

function addLanguageControl(Edit) {
  return function (props) {
    if (props.name !== "core/code") return createElement(Edit, props);

    return createElement(
      Fragment,
      {},
      createElement(Edit, props),
      createElement(
        InspectorControls,
        {},
        createElement(
          PanelBody,
          { title: "Language", initialOpen: true },
          createElement(SelectControl, {
            label: "Language",
            value: props.attributes.language,
            options: [
              { label: "None", value: "" },
              { label: "JavaScript", value: "javascript" },
              { label: "TypeScript", value: "typescript" },
              { label: "JSX", value: "jsx" },
              { label: "TSX", value: "tsx" },
              { label: "HTML", value: "html" },
              { label: "CSS", value: "css" },
              { label: "PHP", value: "php" },
              { label: "Python", value: "python" },
            ],
            onChange: (value) => props.setAttributes({ language: value }),
          })
        )
      )
    );
  };
}
addFilter("editor.BlockEdit", "cbls/add-language-control", addLanguageControl);
