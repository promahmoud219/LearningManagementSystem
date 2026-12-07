
export function createCourseOfferingCard() {

    const card = document.createElement("article");
    card.classList.add("course-card");

    const thumbnail = document.createElement("div");
    thumbnail.classList.add("course-card__thumbnail");
    
    const body = document.createElement("div");
    body.classList.add("course-card__body");

    card.append(thumbnail, body);

    
    // thumbnail 
    const thumbnailImage = document.createElement("img");
    thumbnailImage.classList.add("course-card__image");
    thumbnailImage.src = "./src/assets/articulo.png";
    thumbnailImage.alt = "Artículos y Lecturas course cover";

    const academicYear = document.createElement("span"); 
    academicYear.classList.add("course-card__academic-year");
    academicYear.textContent = "الفرقة الثالثة";

    thumbnail.append(thumbnailImage, academicYear);


    // body
    const title = document.createElement("h2");
    title.classList.add("course-card__title");
    title.textContent = "Articulos y Lecturas";
 
    const description = document.createElement("p");
    description.classList.add("course-card__description");
    description.textContent =
        "Explore Spanish articles and reading materials to improve your comprehension "
        + "and language skills.";

        
        const instructor = document.createElement("div");
    instructor.classList.add("course-card__instructor");

    const instructorImage = document.createElement("img");
    instructorImage.classList.add("course-card__instructor-avatar");
    instructorImage.src = "./src/assets/instructors photots/marwan tarek.png";
    instructorImage.alt = "";

    const instructorName = document.createElement("span");
    instructorName.classList.add("course-card__instructor-name");
    instructorName.textContent = "Marwan Tarek";

    instructor.append(instructorImage, instructorName);

    
    const price = document.createElement("p");
    price.classList.add("course-card__price");
    
    const currency = document.createElement("span");
    currency.classList.add("course-card__currency");
    currency.textContent = "EGP";
    
    
    const priceValue = document.createElement("data");
    priceValue.classList.add("course-card__value");
    priceValue.value = "750";
    priceValue.textContent = "750";

    price.append(currency, priceValue);
    

    const instructorAndPrice = document.createElement("div");
    instructorAndPrice.classList.add("course-card__instructor-and-price");
    instructorAndPrice.append(instructor, price);


    const actionBtn = document.createElement("a");
    actionBtn.classList.add("course-card__action");
    actionBtn.href = "#";

    const actionText = document.createElement("span");
    actionText.classList.add("course-card__action-text");
    actionText.textContent = "View Course";
    
    actionBtn.append(actionText);

    actionBtn.insertAdjacentHTML(
        "beforeend",
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M598.6 342.6C611.1 330.1 611.1 309.8 598.6 297.3L470.6 169.3C458.1 156.8 437.8 156.8 425.3 169.3C412.8 181.8 412.8 202.1 425.3 214.6L498.7 288L64 288C46.3 288 32 302.3 32 320C32 337.7 46.3 352 64 352L498.7 352L425.3 425.4C412.8 437.9 412.8 458.2 425.3 470.7C437.8 483.2 458.1 483.2 470.6 470.7L598.6 342.7z"/></svg>`
    )    

    body.append(title, description, instructorAndPrice, actionBtn);

    return card;        
}

