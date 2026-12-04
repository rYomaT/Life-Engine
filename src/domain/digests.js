// Life Engine — Step 1 Foundation: domain digest utility.
//
// Pure digest function (no I/O). The domain uses SHA-256 digests to bind a
// request to its exact payload (payload_sha256) and to a contract
// fingerprint. This is the default implementation of the DigestPort (see
// the ports module); the port exists so tests can substitute a deterministic
// digest without changing the domain.

import { createHash } from "node:crypto";

export function sha256Hex(text) {
  return createHash("sha256").update(text, "utf8").digest("hex");
}
