
#!/bin/bash

JENKINS_URL="http://localhost:8080"
JENKINS_JOB="Playwright-Practice-CI"

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
WATCH_DIR="$PROJECT_DIR/tests"

TEST_ENV="dev"
TEST_TAG="all"

if [[ -z "$JENKINS_USER" || -z "$JENKINS_TOKEN" ]]; then
    echo "ERROR: Jenkins credentials are missing."
    exit 1
fi

echo "Watching: $WATCH_DIR"
echo "Press Ctrl+C to stop."

fswatch -r -l 2 "$WATCH_DIR" |
while IFS= read -r changed_file
do
    # Only trigger for Playwright test specification files
    case "$changed_file" in
        *.spec.ts|*.test.ts|*.spec.js|*.test.js|*.spec.tsx|*.test.tsx)
            echo "Detected: $changed_file"
            echo "Triggering Jenkins..."

            HTTP_STATUS=$(curl -sS -o /dev/null -w "%{http_code}" \
                --user "$JENKINS_USER:$JENKINS_TOKEN" \
                -X POST \
                --data-urlencode "TEST_ENV=$TEST_ENV" \
                --data-urlencode "TEST_TAG=$TEST_TAG" \
                "$JENKINS_URL/job/$JENKINS_JOB/buildWithParameters")

            if [[ "$HTTP_STATUS" == "201" ]]; then
                echo "SUCCESS: Jenkins build queued."
            else
                echo "ERROR: Jenkins returned HTTP $HTTP_STATUS"
            fi
            ;;
    esac
done
