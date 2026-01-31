$(document).ready(function () {

  $.get("/events", function(events) {
  events.forEach(event => {
    const card = `
      <div class="col">
        <div class="card h-100">
          <img src="${event.image}" class="card-img-top" alt="${event.title}">
          <div class="card-body">
            <h5 class="card-title">${event.title}</h5>
            <p class="card-text">Date: ${event.date}</p>
            <p class="card-text">Time: ${event.time} onwards</p>
            <p class="card-text">Venue: ${event.venue}</p>
          </div>
        </div>
      </div>
    `;
    $(".row.row-cols-1").append(card); // Or $('#eventCards') if you use a specific ID
  });
});
  $(".list-eventForm").click(function () {
    $("#eventForm").slideToggle(); // Toggle form display
  });

 

  $("#newEventForm").submit(function (e) {
    e.preventDefault();

    const name = $("#eventName").val();
    const date = $("#eventDate").val();
    const time = $("#eventTime").val();
    const venue = $("#eventVenue").val();
    const imageFile = $("#eventImage")[0].files[0];

    const reader = new FileReader();

    reader.onload = function (e) {
      const imageUrl = e.target.result;

      $.post("/addevent", {
    title: name,
    date: date,
    time: time,
    venue: venue,
    image: imageUrl
  }, function (savedEvent) {
    
      const card = `
  <div class="col">
    <div class="card h-100">
      <img src="${savedEvent.image}" class="card-img-top" alt="${savedEvent.title}">
      <div class="card-body">
      <h5 class="card-title">${savedEvent.title}</h5>
        
      <p class="card-text">Date: ${new Date(event.date).toLocaleDateString('en-GB', {
      day: 'numeric', month: 'short', year: 'numeric'
      })}</p>


        <p class="card-text">Time: ${savedEvent.time} onwards</p>
        <p class="card-text">Venue: ${savedEvent.venue}</p>
      </div>
    </div>
  </div>
`;


      $(".row.row-cols-1").append(card);
      $("#newEventForm")[0].reset();
      $("#eventForm").slideUp();
  });
    };


    if (imageFile) {
      reader.readAsDataURL(imageFile);
    }
  });
});

$('input[type="search"]').on("input", function () {
  const query = $(this).val().toLowerCase();

  $(".card").each(function () {
    const title = $(this).find(".card-title").text().toLowerCase();
    $(this).parent().toggle(title.includes(query));
  });
});

