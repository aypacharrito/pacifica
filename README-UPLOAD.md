# Pacifica GitHub update

Upload these files into the existing `aypacharrito/Pacifica` repository, preserving the folder paths and replacing files when prompted.

This update changes the customer-facing product language to **Pacifica Legal Access**, retains the **one-time $50 setup fee**, and presents **$250 traffic/infraction** and **$750 misdemeanor attorney fees** as separate attorney charges under separate attorney-client agreements.

The old `/membership` and `/deductibles` routes redirect to `/access` and `/attorney-fees` so existing links do not break.

After uploading, redeploy the repository and update the Stripe webhook/domain environment values only if the domain changes.

