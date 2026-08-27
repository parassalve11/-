import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";

import { normalizeLanguage, translatorFor } from "./lib/i18n";

const useAppDispatch = useDispatch.withTypes();
const useAppSelector = useSelector.withTypes();

// The signed-in account is the source of truth for language; the locally
// remembered preference covers the screens shown before sign-in.
function useLanguage() {
  const accountLanguage = useAppSelector((state) => state.auth.user?.language);
  const localLanguage = useAppSelector((state) => state.preferences.language);
  return normalizeLanguage(accountLanguage ?? localLanguage);
}

function useTranslate() {
  const language = useLanguage();
  return useMemo(() => translatorFor(language), [language]);
}

export {
  useAppDispatch,
  useAppSelector,
  useLanguage,
  useTranslate
};
