import { visit } from 'unist-util-visit';

/**
 * Rehype plugin to wrap images with the 'vignette-cinema' class into a div container.
 * This version is "smart": it detects the {.vignette-cinema} text added in Markdown 
 * right after an image (standard notation without needing remark-attr).
 */
export default function rehypeVignette() {
  return (tree) => {
    // 1. First Pass: Detect text attributes like {.vignette-cinema} after images
    visit(tree, 'element', (pNode) => {
      if (pNode.tagName !== 'p') return;

      const children = pNode.children;
      for (let i = 0; i < children.length; i++) {
        const node = children[i];
        
        // Find an image
        if (node.tagName === 'img') {
          const nextNode = children[i + 1];
          
          // Check if followed by {.vignette-cinema} text
          if (nextNode && nextNode.type === 'text' && /\{\.vignette-cinema\}/.test(nextNode.value)) {
            // Apply class to the image node (internal flag)
            node.properties = node.properties || {};
            node.properties.className = node.properties.className || [];
            if (!Array.isArray(node.properties.className)) node.properties.className = [node.properties.className];
            node.properties.className.push('vignette-cinema');
            
            // Remove the attribute text node
            nextNode.value = nextNode.value.replace(/\{\.vignette-cinema\}/, '').trim();
            if (nextNode.value === '') {
              children.splice(i + 1, 1);
            }
          }
        }
      }
    });

    // 2. Second Pass: Wrap images that have the class
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName === 'img' && node.properties && node.properties.className) {
        const classes = Array.isArray(node.properties.className) 
          ? node.properties.className 
          : [node.properties.className];
          
        if (classes.includes('vignette-cinema')) {
          // Remove from img to avoid double application
          node.properties.className = classes.filter(c => c !== 'vignette-cinema');

          const wrapper = {
            type: 'element',
            tagName: 'div',
            properties: {
              className: ['vignette-cinema', 'relative', 'block', 'w-full', 'my-12', 'overflow-hidden', 'rounded-lg', 'shadow-2xl']
            },
            children: [node]
          };

          parent.children[index] = wrapper;
        }
      }
    });
  };
}
