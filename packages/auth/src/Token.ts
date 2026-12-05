import * as Digest from "effect/crypto/Digest";
import * as SecureRandom from "effect/crypto/SecureRandom";
import * as Effect from "effect/Effect";
import * as Base64Url from "effect/encoding/Base64Url";
import * as Redacted from "effect/Redacted";

/** Marks platform tokens so they are easy to spot in logs and secret scanners. */
export const prefix = "ocp_";

const tokenBytes = 32;
const encoder = new TextEncoder();

/** A new bearer token: the prefix and 256 random bits, base64url encoded. */
export const generate: Effect.Effect<Redacted.Redacted, never, SecureRandom.SecureRandom> =
	Effect.gen(function* () {
		const random = yield* SecureRandom.SecureRandom;
		const bytes = yield* random.randomBytes(tokenBytes);
		return Redacted.make(`${prefix}${Base64Url.encode(bytes)}`);
	});

/**
 * The SHA-256 hex digest a token is stored and looked up by. Tokens carry 256
 * random bits, so a fast unsalted hash is enough; passwords use `Password`.
 */
export const hash = (token: Redacted.Redacted): Effect.Effect<string, never, Digest.Digest> =>
	Digest.Digest.use((digest) =>
		digest.digestHex(Digest.sha256, encoder.encode(Redacted.value(token))),
	);
