'use strict';
// Mandatory filename gate: inspect only URI/path metadata, never file contents.
function sensitivePath(value) {
  let path=String(value?.path??value??'');
  try { path=decodeURIComponent(path); } catch { /* malformed escape: use raw path */ }
  const parts=path.replace(/\\/g,'/').toLowerCase().split('/').filter(Boolean);
  const name=parts.at(-1)||'';
  return parts.some(p=>['.git','.ssh','.aws','.gnupg','.azure','.kube','.secrets','secrets','credentials','.direnv'].includes(p)) ||
    /^(?:\.env(?:[._-].*|rc$|$)|.*\.env(?:[._-].*|rc$|$)|\.gitignore|\.gitconfig|\.git-credentials|\.netrc|_netrc|\.npmrc|\.pypirc|\.dockercfg|\.htpasswd|\.pgpass|\.my\.cnf|\.vault-token|\.terraformrc|terraform\.rc|\.ds_store|id_(?:rsa|dsa|ecdsa|ed25519)(?:\..*)?|(?:.*[._-])?(?:credentials?|secrets?|passwords?|tokens?|api[-_]?keys?|private[-_]?keys?|service[-_]?accounts?)(?:[._-].*|$)|(?:.*[._-])?(?:keychain|keystore|truststore)(?:[._-].*|$))$/i.test(name) ||
    /\.(?:pem|key|pfx|p12|pkcs12|jks|keystore|kdbx|ppk|tfstate|tfvars)(?:\..*)?$/i.test(name) ||
    /^(?:application_default_credentials\.json|google-services\.json|googleservice-info\.plist|local\.properties|docker-config\.json|config\.json\.auth)$/i.test(name) ||
    (name==='config.json'&&parts.includes('.docker'));
}
// Best-effort screening for credentials in otherwise eligible source files.
// Conservative: false positives may skip a backup. This is not a secret scanner guarantee.
function containsSecrets(text) {
  return /-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----|\b(?:gh[pousr]_[A-Za-z0-9_]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9_-]{20,}|AKIA[A-Z0-9]{16}|ASIA[A-Z0-9]{16}|xox[baprs]-[A-Za-z0-9-]{12,}|AIza[A-Za-z0-9_-]{30,})\b|\b(?:Bearer\s+[A-Za-z0-9._~+/-]{8,}|[a-z][a-z0-9+.-]*:\/\/[^\s/@:]+:[^\s/@]+@)|["']?\b(?:[a-z0-9_-]*(?:password|passwd|secret|api[_-]?key|access[_-]?token|refresh[_-]?token|private[_-]?key|client[_-]?secret|authorization|connection[_-]?string))["']?\s*[:=]\s*(?:["'][^"'\r\n]+["']|[^\s,;{}]+)/i.test(String(text??''));
}
function safeSnapshot(s) { return !!s && typeof s.text==='string' && !!s.uri && !sensitivePath(s.uri) && !sensitivePath(s.path) && !containsSecrets(s.text); }
module.exports={sensitivePath,containsSecrets,safeSnapshot};
