# Ultimate Pokémon Center Archive

This repository is a archive of http://www.upokecenter.com/, a fansite that documented various game mechanics about the Pokémon games. It was created by Peter O. (poccil).

This archive has been crawled from https://upcarchive.playker.info/0/, another archive of the original site. The main goal of this repository is to host the content of the original site in GitHub Pages (it's free!).

Command used to crawl the site:
```shell
rm -fr docs
wget --recursive \
   --no-clobber \
   --page-requisites \
   --html-extension \
   --convert-links \
   --restrict-file-names=windows \
   --domains upcarchive.playker.info \
   --no-parent \
   --cut-dirs=2 \
  https://upcarchive.playker.info/0/upokecenter/content/the-ultimate-pokemon-center-site-map.html
mv upcarchive.playker.info/ docs/
cat << EOF > docs/README.md
# Ultimate Pokémon Center Archive

Click [here](./content/main-page.html) to visit the site.
EOF
```
_Note: The archive does not contain the Pokedex data._
