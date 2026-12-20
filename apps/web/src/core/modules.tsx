export interface PlatformModule {
  id: string;
  name: string;
  path: string;
  featureFlag: string;
}

export const platformModules: PlatformModule[] = [
  {
    id: "messages",
    name: "Messages",
    path: "/messages",
    featureFlag: "VITE_ENABLE_MESSAGES",
  },
  {
    id: "events",
    name: "Events",
    path: "/events",
    featureFlag: "VITE_ENABLE_EVENTS",
  },
  {
    id: "resources",
    name: "Resources",
    path: "/resources",
    featureFlag: "VITE_ENABLE_RESOURCES",
  },
];

export const enabledModules = platformModules.filter(
  (module) =>
    import.meta.env[module.featureFlag] === "true"
);
