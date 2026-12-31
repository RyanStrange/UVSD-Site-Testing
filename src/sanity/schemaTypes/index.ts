import { missionType } from "./missionTypes";
import { objectTypes } from "./objects";
import { collectionTypes } from "./collections";
import { pageTypes } from "./pages";

export const schemaTypes = [
  ...objectTypes,
  ...pageTypes,
  missionType,
  ...collectionTypes,
];
