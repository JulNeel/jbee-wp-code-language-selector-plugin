<?php
/*
Plugin Name: JBEE Code Language Selector
Description: Permet de sélectionner un langage dans les blocs code et ajoute la classe language-xxx automatiquement.
Version: 1.0
Author: Julien Bruneel
*/

if (!defined('ABSPATH'))
  exit;

function cbls_enqueue_editor_script()
{
  wp_enqueue_script(
    'cbls-editor',
    plugins_url('block-code-language.js', __FILE__),
    array('wp-blocks', 'wp-hooks', 'wp-element', 'wp-components', 'wp-block-editor'),
    filemtime(plugin_dir_path(__FILE__) . 'block-code-language.js'),
    true
  );
}
add_action('enqueue_block_editor_assets', 'cbls_enqueue_editor_script');

add_filter('render_block', function ($block_content, $block) {
  if ($block['blockName'] === 'core/code' && !empty($block['attrs']['language'])) {
    $lang = esc_attr($block['attrs']['language']);
    $block_content = str_replace(
      '<pre class="wp-block-code">',
      '<pre class="wp-block-code language-' . $lang . '">',
      $block_content
    );
    $block_content = str_replace(
      '<code>',
      '<code class="language-' . $lang . '">',
      $block_content
    );
  }
  return $block_content;
}, 10, 2);
