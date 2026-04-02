/**
 * Función para detectar dependencias mínimas entre snippets
 * Simplificación: busca imports relativos y referencias a otros archivos
 */
function detectDependencies(filePath, baseDir = CACHE_DIR) {
    const content = fs.readFileSync(filePath, 'utf8');
    const deps = [];

    // Detecta imports JS/TS/Remotion
    const importRegex = /import\s+.*?\s+from\s+['"](.+?)['"]/g;
    let match;
    while ((match = importRegex.exec(content)) !== null) {
        const depPath = path.resolve(path.dirname(filePath), match[1]);
        if (fs.existsSync(depPath) && getStatus(depPath) === 'OK') {
            deps.push(depPath);
        }
    }

    // Detecta componentes Astro importados
    const astroRegex = /---\s*import\s+(\w+)\s+from\s+['"](.+?)['"]/g;
    while ((match = astroRegex.exec(content)) !== null) {
        const depPath = path.resolve(path.dirname(filePath), match[2]);
        if (fs.existsSync(depPath) && getStatus(depPath) === 'OK') {
            deps.push(depPath);
        }
    }

    return deps;
}

/**
 * Genera un prompt avanzado para GPT incluyendo dependencias OK
 */
function generateAdvancedPrompt() {
    const failFiles = [];
    function collectFailFiles(dir, relative = '') {
        fs.readdirSync(dir).forEach(file => {
            const fullPath = path.join(dir, file);
            const stats = fs.statSync(fullPath);
            if (stats.isDirectory()) {
                collectFailFiles(fullPath, path.join(relative, file));
            } else {
                failFiles.push(path.join(relative, file));
            }
        });
    }
    collectFailFiles(FAIL_DIR);

    if (failFiles.length === 0) return console.log('Todos los snippets están OK, nada para enviar a GPT.');

    let prompt = `Hola GPT, vamos a revisar un proyecto parcialmente roto.\nObjetivo: arreglar solo los snippets que fallan.\n`;

    failFiles.forEach(f => {
        const absPath = path.join(FAIL_DIR, f);
        const deps = detectDependencies(absPath);
        prompt += `\nArchivo: ${f}\nDependencias OK necesarias:\n${deps.map(d => '- ' + d).join('\n') || 'Ninguna'}\n`;
    });

    prompt += `
Instrucciones:
- No tocar archivos OK directamente
- Explicá brevemente qué error corregís
- Devuelve solo el código listo para copiar/pegar
- Mantén estilo y dependencias existentes
`;

    fs.writeFileSync('prompt_for_gpt_advanced.txt', prompt);
    console.log('✅ Prompt avanzado generado: prompt_for_gpt_advanced.txt');
}

// Ejecutar prompt avanzado
generateAdvancedPrompt();