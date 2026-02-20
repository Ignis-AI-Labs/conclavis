#!/usr/bin/env sh

set -eu

NODE_BASE_NAME="${CONCLAVIS_GATEWAY_NODE_BASENAME:-conclavis_gateway}"

if [ -z "${CONCLAVIS_GATEWAY_NODE_FLAG:-}" ] && [ -n "${CONCLAVIS_GATEWAY_NODE_NAME:-}" ]; then
	case "${CONCLAVIS_GATEWAY_NODE_NAME}" in
		*@*)
			CONCLAVIS_GATEWAY_NODE_FLAG="-name"
			;;
		*)
			CONCLAVIS_GATEWAY_NODE_FLAG="-sname"
			;;
	esac
	export CONCLAVIS_GATEWAY_NODE_FLAG
fi

if [ -z "${CONCLAVIS_GATEWAY_NODE_HOST:-}" ]; then
	if [ -n "${HOSTNAME:-}" ]; then
		CONCLAVIS_GATEWAY_NODE_HOST="$HOSTNAME"
	else
		CONCLAVIS_GATEWAY_NODE_HOST="$(hostname)"
	fi
	export CONCLAVIS_GATEWAY_NODE_HOST
fi

if [ -n "${CONCLAVIS_GATEWAY_NODE_FLAG:-}" ]; then
	case "$CONCLAVIS_GATEWAY_NODE_FLAG" in
		-name | -sname)
			;;
		*)
			echo "Invalid CONCLAVIS_GATEWAY_NODE_FLAG: $CONCLAVIS_GATEWAY_NODE_FLAG" >&2
			exit 64
			;;
	esac
fi

if [ -z "${CONCLAVIS_GATEWAY_NODE_FLAG:-}" ]; then
	NODE_MODE=""
	if [ -n "${CONCLAVIS_GATEWAY_NODE_MODE:-}" ]; then
		NODE_MODE="$CONCLAVIS_GATEWAY_NODE_MODE"
	fi

	if [ -z "$NODE_MODE" ]; then
		FQDN_HOST=""
		if command -v hostname >/dev/null 2>&1; then
			FQDN_HOST="$(hostname -f 2>/dev/null || true)"
		fi

		if [ -n "$FQDN_HOST" ] && printf '%s' "$FQDN_HOST" | grep -q '\.'; then
			NODE_MODE="long"
			CONCLAVIS_GATEWAY_NODE_HOST="$FQDN_HOST"
		else
			if printf '%s' "$CONCLAVIS_GATEWAY_NODE_HOST" | grep -q '\.'; then
				NODE_MODE="long"
			else
				NODE_MODE="short"
			fi
		fi
	fi

	case "$NODE_MODE" in
		long)
			CONCLAVIS_GATEWAY_NODE_FLAG="-name"
			;;
		short)
			CONCLAVIS_GATEWAY_NODE_FLAG="-sname"
			;;
		*)
			echo "Invalid CONCLAVIS_GATEWAY_NODE_MODE: $NODE_MODE" >&2
			exit 64
			;;
	esac

	export CONCLAVIS_GATEWAY_NODE_FLAG
	export CONCLAVIS_GATEWAY_NODE_HOST
fi

if [ -z "${CONCLAVIS_GATEWAY_NODE_NAME:-}" ]; then
	if [ "$CONCLAVIS_GATEWAY_NODE_FLAG" = "-name" ]; then
		CONCLAVIS_GATEWAY_NODE_NAME="${NODE_BASE_NAME}@${CONCLAVIS_GATEWAY_NODE_HOST}"
	else
		SAFE_HOST="$(printf '%s' "$CONCLAVIS_GATEWAY_NODE_HOST" | tr -c 'A-Za-z0-9' '_' | tr 'A-Z' 'a-z')"
		CONCLAVIS_GATEWAY_NODE_NAME="${NODE_BASE_NAME}_${SAFE_HOST}"
	fi
	export CONCLAVIS_GATEWAY_NODE_NAME
fi

if [ "$CONCLAVIS_GATEWAY_NODE_FLAG" = "-sname" ]; then
	case "$CONCLAVIS_GATEWAY_NODE_NAME" in
		*@*)
			echo "CONCLAVIS_GATEWAY_NODE_NAME must not include '@' when using -sname." >&2
			exit 64
			;;
	esac
fi

exec /opt/conclavis_gateway/bin/conclavis_gateway foreground
