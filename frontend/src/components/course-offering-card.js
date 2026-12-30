 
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

  console.log(courseOffering);
  const courseOfferingCardElement = document.createElement("article");
  courseOfferingCardElement.classList.add("course-offering-card");

  const body = document.createElement("div");
  body.classList.add("course-offering-card__body");

  const thumbnailElement = createThumbnail(
    academicYear,
    thumbnailUrl,
    courseName,
  );
  const titleElement = createTitle(courseName);
  const studyInfoElement = createStudyInfo(studyYear, terms);
  const currentEnrollmentsElement = createCurrentEnrollments(
    currentEnrollmentCount
  );
  const departmentsElement = createDepartments(departments);
  const instructorsElement = createInstructors(instructors);
  const footerElement = createFooter(price);

  body.append(
    titleElement,
    departmentsElement,
    studyInfoElement,
    currentEnrollmentsElement,
    instructorsElement,
  );

  courseOfferingCardElement.append(thumbnailElement, body, footerElement);

  return courseOfferingCardElement;
}

function createTitle(courseName) {
  const titleElement = document.createElement("h2");
  titleElement.classList.add("course-offering-card__title");
  titleElement.textContent = courseName;

  return titleElement;
}

function createStudyInfo(studyYear, terms) {
  const studyInfoElement = document.createElement("section");
  studyInfoElement.classList.add("course-offering-card__study-info");

  studyInfoElement.append(createStudyYear(studyYear), createTerms(terms));

  return studyInfoElement;
}

function createStudyYear(studyYear) {
  const studyYearElement = document.createElement("span");
  studyYearElement.classList.add("course-offering-card__study-year");
  studyYearElement.textContent = studyYearLabels[studyYear];

  return studyYearElement;
}

function createTerms(terms) {
  const termsElement = document.createElement("div");
  termsElement.classList.add("course-offering-card__terms");

  terms.forEach((t, index) => {
    if (index !== 0) {
        termsElement.append(" + ");
    }
    const term = document.createElement("span");
    term.classList.add("course-offering-card__term");
    term.textContent = termsLabels[t];
    termsElement.append(term);
  });

  return termsElement;
}

function createDepartments(departments) {
  const departmentsElement = document.createElement("section");
  departmentsElement.classList.add("course-offering-card__departments");

  console.log(departments.length);

  departments.forEach((department) => {
    const departmentElement = document.createElement("span");
    departmentElement.classList.add("course-offering-card__department");
    departmentElement.textContent = department.name;
    departmentsElement.append(departmentElement);
  });

  return departmentsElement;
}

function createInstructorsTitle() {
  const instructorTitle = document.createElement("span");
  instructorTitle.classList.add("course-offering-card__instructor-title");
  instructorTitle.textContent = "المدرسون";

  return instructorTitle;
}

function createInstructorName(fullName) {
  const container = document.createElement("li");
  
  const linkElement = document.createElement("a");
  linkElement.classList.add("course-offering-card__instructor-name");
  linkElement.href = "link of his page later";

  const nameElement = document.createElement("span");
  nameElement.textContent = fullName;
  
  linkElement.append(nameElement);
  container.append(linkElement);
  return container;
} 

function createInstructorImage(thumbnailUrl, fullName) {
  const instructorImage = document.createElement("img");
  instructorImage.classList.add("course-offering-card__instructor-avatar");
  instructorImage.src = thumbnailUrl;
  instructorImage.alt = fullName;

  return instructorImage;
}

function createInstructorsImages(instructors) {
  const instructorsImagesElement = document.createElement("div");
  instructorsImagesElement.classList.add(
    "course-offering-card__instructors-images",
  );

  instructors.forEach((i) => {
    instructorsImagesElement.append(
      createInstructorImage(i.thumbnailUrl, i.fullName),
    );
  });

  return instructorsImagesElement;
}

function createInstructorsNames(instructors) {
  const container = document.createElement("div");
  container.classList.add(
    "course-offering-card__instructors-names",
  );

  const title = createInstructorsTitle();

  container.append(title);

  const InstructorsNamesList = document.createElement("ul");
  InstructorsNamesList.classList.add("course-offering-card__instructors-names-list");
  instructors.forEach((instructor) => {
    InstructorsNamesList.append(createInstructorName(instructor.fullName));
  }); 

  container.append(InstructorsNamesList);
  return container;
}

function createInstructors(instructors) {
  const instructorsElement = document.createElement("section");
  instructorsElement.classList.add("course-offering-card__instructors");

  instructorsElement.append(
    createInstructorsNames(instructors),
    createInstructorsImages(instructors),
  );

  return instructorsElement;
}

function createThumbnail(academicYear, thumbnailUrl, courseName) {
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

function createFooter(price) {
  const footer = document.createElement("footer");
  footer.classList.add("course-offering-card__footer");

  const priceElement = createPriceElement(price);
  const actionElement = createActionElement();

  footer.append(priceElement, actionElement);

  return footer;
}

function createPriceElement(price) {
  const container = document.createElement("span");
  container.classList.add("course-offering-card__price");

  const currencySymbol = document.createElement("span");
  currencySymbol.textContent = "ج.م";
  currencySymbol.classList.add("course-offering-card__price-currency-symbol");
  
  const amount = document.createElement("span");
  amount.classList.add("course-offering-card__price-amount");

  price === 0
    ? (amount.textContent = "مجاني")
    : (amount.append(price, currencySymbol));

  container.append(amount);
  return container;
}

function createActionElement() {
  const actionElement = document.createElement("a");
  actionElement.classList.add("course-offering-card__action");
  actionElement.textContent = "سجل الأن";
  actionElement.href = "http://www.google.com";

  return actionElement;
}

function createCurrentEnrollments(currentEnrollmentCount) {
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
