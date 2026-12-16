# Argo CD Matrix notifications

The Argo CD Notifications controller sends a Matrix message through Hookshot when an application sync succeeds, fails, or becomes `OutOfSync`. OutOfSync notifications are immediate and are sent once per observed sync revision.

Provide the Hookshot inbound webhook URL in the `argocd-notifications-secret` Secret in namespace `argocd`, using the `matrix-hookshot-url` key. Keep the URL SOPS-encrypted; it is not included in this repository change.
