# Builds a side-by-side Android vs iOS screenshot comparison.
# Input:  reports/screenshots/compare/<page>-android.png and <page>-ios.png
# Output: reports/screenshots/compare/<page>-compare.png
#
# Build: docker build -t screenshot-compare docker/screenshot-compare
# Run:   docker run --rm --user "$(id -u):$(id -g)" -v "$PWD:/work" screenshot-compare <page>
FROM alpine:3.20

RUN apk add --no-cache imagemagick font-dejavu

COPY compare.sh /usr/local/bin/compare-screenshots
RUN chmod +x /usr/local/bin/compare-screenshots

WORKDIR /work
ENTRYPOINT ["compare-screenshots"]
