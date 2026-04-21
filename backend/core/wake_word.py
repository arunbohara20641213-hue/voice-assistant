class WakeWordEngine:
    """Porcupine-based wake-word engine scaffold.

    This keeps imports local and optional so the app can run without
    pvporcupine/sounddevice until Phase 1 dependencies are installed.
    """

    def __init__(self, access_key: str, keyword_path: str):
        self.access_key = access_key
        self.keyword_path = keyword_path
        self._porcupine = None

    def initialize(self) -> tuple[bool, str]:
        try:
            import pvporcupine  # type: ignore

            self._porcupine = pvporcupine.create(
                access_key=self.access_key,
                keyword_paths=[self.keyword_path] if self.keyword_path else None,
            )
            return True, "wake-word engine initialized"
        except Exception as exc:
            return False, f"wake-word unavailable: {exc}"

    def close(self) -> None:
        if self._porcupine is not None:
            self._porcupine.delete()
            self._porcupine = None
