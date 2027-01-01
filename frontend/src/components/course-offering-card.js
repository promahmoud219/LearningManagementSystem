export function createCourseOfferingCard(courseOffering) {
  const {
    courseName,
    thumbnailUrl,
    departments,
    academicYear,
    terms,
    studyYear,
    price,
    currentEnrollmentCount,
    instructors,
  } = courseOffering;

  const cardElement = document.createElement("article");
  cardElement.classList.add("course-offering-card");

  const bodyElement = document.createElement("div");
  bodyElement.classList.add("course-offering-card__body");

  const thumbnailElement = createCourseThumbnail(
    academicYear,
    thumbnailUrl,
    courseName,
  );
  const titleElement = createCourseTitle(courseName);
  const studyInfoElement = createStudyInfoSection(studyYear, terms);
  const currentEnrollmentsElement = createEnrollmentCount(
    currentEnrollmentCount
  );
  const departmentsElement = createDepartmentList(departments);
  const instructorsElement = createInstructorsSection(instructors);
  const footerElement = createCourseOfferingFooter(price);

  bodyElement.append(
    titleElement,
    departmentsElement,
    studyInfoElement,
    currentEnrollmentsElement,
    instructorsElement,
  );

  cardElement.append(thumbnailElement, bodyElement, footerElement);

  return cardElement;
}

function createCourseTitle(courseName) {
  const titleElement = document.createElement("h2");
  titleElement.classList.add("course-offering-card__title");
  titleElement.textContent = courseName;

  return titleElement;
}

function createStudyInfoSection(studyYear, terms) {
  const studyInfoElement = document.createElement("section");
  studyInfoElement.classList.add("course-offering-card__study-info");

  studyInfoElement.append(createStudyYearLabel(studyYear), createTermLabels(terms));

  return studyInfoElement;
}

function createStudyYearLabel(studyYear) {
  const studyYearElement = document.createElement("span");
  studyYearElement.classList.add("course-offering-card__study-year");
  studyYearElement.textContent = studyYearLabels[studyYear];

  return studyYearElement;
}

function createTermLabels(terms) {
  const termsElement = document.createElement("div");
  termsElement.classList.add("course-offering-card__terms");

  terms.forEach((termNumber, index) => {
    if (index !== 0) {
        termsElement.append(" + ");
    }
    const term = document.createElement("span");
    term.classList.add("course-offering-card__term");
    term.textContent = termsLabels[termNumber];
    termsElement.append(term);
  });

  return termsElement;
}

function createDepartmentList(departments) {
  const departmentsElement = document.createElement("section");
  departmentsElement.classList.add("course-offering-card__departments");


  departments.forEach((department) => {
    const departmentElement = document.createElement("span");
    departmentElement.classList.add("course-offering-card__department");
    departmentElement.textContent = department.name;
    departmentsElement.append(departmentElement);
  });

  return departmentsElement;
}

function createInstructorsLabel() {
  const instructorTitle = document.createElement("span");
  instructorTitle.classList.add("course-offering-card__instructor-title");
  instructorTitle.textContent = "المدرسون";

  return instructorTitle;
}

function createInstructorListItem(fullName) {
  const container = document.createElement("li");
  
  const linkElement = document.createElement("a");
  linkElement.classList.add("course-offering-card__instructor-name");

  const nameElement = document.createElement("span");
  nameElement.textContent = fullName;
  
  linkElement.append(nameElement);
  container.append(linkElement);
  return container;
} 

function createInstructorAvatar(thumbnailUrl, fullName) {
  const instructorImage = document.createElement("img");
  instructorImage.classList.add("course-offering-card__instructor-avatar");
  instructorImage.src = thumbnailUrl;
  instructorImage.alt = fullName;

  return instructorImage;
}

function createInstructorAvatars(instructors) {
  const instructorsImagesElement = document.createElement("div");
  instructorsImagesElement.classList.add(
    "course-offering-card__instructors-images",
  );

  instructors.forEach((instructor) => {
    instructorsImagesElement.append(
      createInstructorAvatar(instructor.thumbnailUrl, instructor.fullName),
    );
  });

  return instructorsImagesElement;
}

function createInstructorNamesList(instructors) {
  const container = document.createElement("div");
  container.classList.add(
    "course-offering-card__instructors-names",
  );

  const title = createInstructorsLabel();

  container.append(title);

  const listItemElement = document.createElement("ul");
  listItemElement.classList.add("course-offering-card__instructors-names-list");
  instructors.forEach((instructor) => {
    listItemElement.append(createInstructorListItem(instructor.fullName));
  }); 

  container.append(listItemElement);
  return container;
}

function createInstructorsSection(instructors) {
  const instructorsElement = document.createElement("section");
  instructorsElement.classList.add("course-offering-card__instructors");

  instructorsElement.append(
    createInstructorNamesList(instructors),
    createInstructorAvatars(instructors),
  );

  return instructorsElement;
}

function createCourseThumbnail(academicYear, thumbnailUrl, courseName) {
  const academicYearElement = document.createElement("span");
  academicYearElement.classList.add("course-offering-card__academic-year");
  academicYearElement.textContent = academicYear;

  const thumbnailElement = document.createElement("div");
  thumbnailElement.classList.add("course-offering-card__thumbnail");

  const imageElement = document.createElement("img");
  imageElement.classList.add("course-offering-card__image");
  imageElement.src = thumbnailUrl;
  imageElement.alt = courseName;

  thumbnailElement.append(imageElement, academicYearElement);

  return thumbnailElement;
}

function createCourseOfferingFooter(price) {
  const footer = document.createElement("footer");
  footer.classList.add("course-offering-card__footer");

  const priceElement = createPriceDisplay(price);
  const actionElement = createEnrollmentAction();

  footer.append(priceElement, actionElement);

  return footer;
}

function createPriceDisplay(price) {
  const priceElement = document.createElement("span");
  priceElement.classList.add("course-offering-card__price");

  const currencySymbol = document.createElement("span");
  currencySymbol.textContent = "ج.م";
  currencySymbol.classList.add("course-offering-card__price-currency-symbol");
  
  const amount = document.createElement("span");
  amount.classList.add("course-offering-card__price-amount");

  price === 0
    ? (amount.textContent = "مجاني")
    : (amount.append(price, currencySymbol));

  priceElement.append(amount);
  return priceElement;
}

function createEnrollmentAction() {
  const actionElement = document.createElement("a");
  actionElement.classList.add("course-offering-card__action");
  actionElement.textContent = "سجل الأن";

  return actionElement;
}

function createEnrollmentCount(currentEnrollmentCount) {
  const container = document.createElement("p");
  container.classList.add("course-offering-card__enrollments-count");

  const count = document.createElement("span");
  count.textContent = currentEnrollmentCount;
  container.append("المسجلون: ", count);

  return container;
}

const termsLabels = {
  1: "الترم الأول",
  2: "الترم الثاني",
};

const studyYearLabels = {
  1: "الفرقة الأولى",
  2: "الفرقة الثانية",
  3: "الفرقة الثالثة",
  4: "الفرقة الرابعة",
};
