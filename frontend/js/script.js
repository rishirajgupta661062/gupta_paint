const contractorNumber = "919149943438";

function choose(service) {
  document.getElementById("workType").value = service;
  document.getElementById("register").scrollIntoView({
    behavior: "smooth"
  });
}

const photoInput = document.getElementById("housePhotos");

photoInput.addEventListener("change", function() {
  const count = this.files.length;
  document.getElementById("fileCount").textContent =
    count + " photo(s) selected";
});

document.getElementById("nriForm").addEventListener("submit", function(e) {

  e.preventDefault();

  const get = id => document.getElementById(id).value.trim();

  const photos = photoInput.files.length;

  const message = `
*NRI HOUSE PAINTING INQUIRY*

*HOMEOWNER DETAILS*
Name: ${get("ownerName")}
Country: ${get("country")}
WhatsApp: ${get("ownerWhatsapp")}
Call Time: ${get("callTime") || "Anytime"}

*PROPERTY DETAILS*
House No: ${get("houseNumber")}
City: ${get("cityState")}
Address: ${get("fullAddress")}
Service: ${get("workType")}
House Size: ${get("houseSize") || "Not specified"}

*CARETAKER DETAILS*
Name: ${get("caretakerName")}
Phone: ${get("caretakerPhone")}

Photos selected: ${photos}

Please contact me for a site inspection.
`;

  document.getElementById("summaryOutput").textContent = message;

  document.getElementById("waLink").href =
    "https://wa.me/" + contractorNumber +
    "?text=" + encodeURIComponent(message);

  document.getElementById("summary").style.display = "block";

  document.getElementById("summary").scrollIntoView({
    behavior: "smooth"
  });

});
