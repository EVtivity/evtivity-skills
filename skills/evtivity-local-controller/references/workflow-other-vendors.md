# Another vendor's controller on the EVtivity CSMS

Part of the evtivity-local-controller skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/local-controller-other-vendors.md`.

- Another vendor's controller (`references/local-controller-other-vendors.md`): needs OCPP 2.0.1 or 2.1 and security profile 2 or 3. No delegated panel (`409 LOCAL_CONTROLLER_EXTENSION_UNSUPPORTED`), held message reports or controller updates; its **Details** show **Extension**: **OCA Standard**. Its own connection accepts only BootNotification, Heartbeat, NotifyReport, NotifyEvent, SignCertificate, SecurityEventNotification, the firmware and log status messages and the EVtivity DataTransfer; the CSMS refuses the rest. Connected OCPP 2.0.1 and 2.1 members join through SetNetworkProfile without the member list when it answers `UnknownComponent` or `UnknownVariable` for `EVtivityLocalController.ZoneConfigSchemaVersions`; its own setup must admit them. A version outside the EVtivity line shows **Unsupported Version**, which blocks only a delegated panel.
