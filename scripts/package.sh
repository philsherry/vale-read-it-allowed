#!/bin/sh
# Builds dist/ReadItAllowed.zip, which people list under "Packages" in .vale.ini.
set -eu
cd "$(dirname "$0")/.."
rm -rf dist
mkdir dist
zip -rqX dist/ReadItAllowed.zip ReadItAllowed LICENSE
