const gulp = require("gulp");
const concat = require("gulp-concat");
const ts = require("gulp-typescript");
const clean = require("gulp-clean");
const map = require('map-stream');
const merge = require("merge2");
const package = require('./package.json');


function cleanDist() {
    return gulp.src(['./dist/*'], { read: false }).pipe(clean());
}

function buildDev() {
    const tsProject = ts.createProject("tsconfig.json");
    return tsProject.src()
        .pipe(tsProject())
        .pipe(gulp.dest('dist'));
}

function build() {
    function escapeForTemplateString(input) {
        return input
            .replace(/\\/g, '\\\\') // Escape backslashes
            .replace(/`/g, '\\`')   // Escape backticks
            .replace(/\${/g, '\\${'); // Escape ${ to prevent interpolation
    }

    // load files from "src/files" folder as text
    const files = gulp.src("./src/files/*")
        .pipe(map((file, done) => {
            const escapedContent = escapeForTemplateString(file.contents.toString());
            const contents = `'${file.basename}': () =>\n\`\n${escapedContent}\n\`,\n`;
            file.contents = Buffer.from(contents);
            file.basename = file.basename + '.js';

            done(null, file);
        }))
        .pipe(concat("files.js"))
        .pipe(map((file, done) => {
            let contents = "";
            contents += "function getFile(name) {\n";
            contents += "const files = {\n";
            contents += file.contents.toString() + "\n";
            contents += "};\n";
            contents += "return files[name]();\n";
            contents += "}\n";
            file.contents = Buffer.from(contents);

            done(null, file);
        }));

    // transpile source
    const tsProject = ts.createProject("tsconfig.json");
    const transpiledTs = tsProject.src()
        .pipe(tsProject());

    // merge source and files and wrap in an enclosure
    const bundle = merge(transpiledTs, files)
        .pipe(concat(`bundle.js`))
        .pipe(map((file, done) => {
            let contents = "";
            contents += "(function () {\n";
            contents += file.contents.toString() + "\n";
            contents += "})();";
            file.contents = Buffer.from(contents);

            done(null, file);
        }));

    // add script metadata section
    const bundleWithHeader = merge(gulp.src("./userScriptMeta.js"), bundle)
        .pipe(concat(`${package.name}.js`));

    return bundleWithHeader
        .pipe(gulp.dest("./dist"));
}


module.exports.default = gulp.series(cleanDist, build);

module.exports.watch = () => gulp.watch(["./userScriptMeta.js", './src/**/*'], gulp.series(buildDev, build));
