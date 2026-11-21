#!/bin/sh
set -eu

BUCKET="tarpisto-local"
KEY_ID="GK000000000000000000000000"
SECRET_KEY="0000000000000000000000000000000000000000000000000000000000000000"
REGION="eu-west-1"

rm -f /tmp/ready
garage server &
SERVER_PID=$!
trap 'kill -TERM "$SERVER_PID"; wait "$SERVER_PID"' TERM INT

until garage status >/dev/null 2>&1; do
    kill -0 "$SERVER_PID" 2>/dev/null || exit 1
    sleep 1
done

if [ ! -f /data/.initialised ]; then
    echo "Initialising Garage layout, key and bucket $BUCKET."
    if garage layout show | grep -q 'Current cluster layout version: 0'; then
        NODE_ID="$(garage node id --quiet | cut -d@ -f1)"
        garage layout assign --zone dc1 --capacity 1G "$NODE_ID"
        garage layout apply --version 1
    fi
    garage key info "$KEY_ID" >/dev/null 2>&1 || garage key import --yes -n tarpisto "$KEY_ID" "$SECRET_KEY"
    garage bucket info "$BUCKET" >/dev/null 2>&1 || garage bucket create "$BUCKET"
    garage bucket allow --read --write --owner "$BUCKET" --key "$KEY_ID"

    upload() {
        curl --fail --silent --show-error \
            --aws-sigv4 "aws:amz:$REGION:s3" --user "$KEY_ID:$SECRET_KEY" \
            -H "Content-Type: $3" -H "Content-Disposition: inline; filename=\"$4\"" \
            -T "$1" "http://127.0.0.1:9001/$BUCKET/$2"
    }
    upload /tmp/sample-pdf.pdf 00000000-0000-4000-0000-000000000000 application/pdf 010122_Example_Course_File_KK.pdf
    upload /tmp/sample-jpg.jpg 00000000-0000-4000-0000-000000000001 image/jpeg 020122_Example_Course_File_KK.jpg
    touch /data/.initialised
fi

touch /tmp/ready
echo "Garage ready."
wait "$SERVER_PID"
