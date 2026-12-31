import type { StructureResolver } from "sanity/structure";

// The studio sidebar, organized the way the site is: each page's own text
// first, then the lists of things shown on those pages.

function singleton(S: Parameters<StructureResolver>[0], type: string, title: string) {
  return S.listItem()
    .title(title)
    .id(type)
    .child(S.document().schemaType(type).documentId(type).title(title));
}

function ordered(S: Parameters<StructureResolver>[0], type: string, title: string, orderField = "order") {
  return S.documentTypeListItem(type)
    .title(title)
    .child(
      S.documentTypeList(type)
        .title(title)
        .defaultOrdering([{ field: orderField, direction: "asc" }]),
    );
}

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      singleton(S, "siteSettings", "Site settings"),
      S.divider(),
      singleton(S, "homePage", "Home page"),
      S.listItem()
        .title("Missions")
        .child(
          S.list()
            .title("Missions")
            .items([
              singleton(S, "missionsPage", "Missions pages"),
              ordered(S, "mission", "Missions", "displayOrder"),
              ordered(S, "pastProject", "Past projects"),
            ]),
        ),
      S.listItem()
        .title("About")
        .child(
          S.list()
            .title("About")
            .items([
              singleton(S, "aboutPage", "About page"),
              singleton(S, "teamPage", "Team page"),
              ordered(S, "person", "Team members"),
              ordered(S, "facility", "Facilities"),
            ]),
        ),
      S.listItem()
        .title("Opportunities")
        .child(
          S.list()
            .title("Opportunities")
            .items([
              singleton(S, "opportunitiesPage", "Opportunities page"),
              ordered(S, "studentRole", "Student roles"),
              ordered(S, "workshop", "Workshops"),
            ]),
        ),
      S.listItem()
        .title("Sponsors")
        .child(
          S.list()
            .title("Sponsors")
            .items([
              singleton(S, "sponsorsPage", "Sponsors page"),
              ordered(S, "sponsor", "Sponsors"),
            ]),
        ),
      singleton(S, "contactPage", "Contact page"),
    ]);
