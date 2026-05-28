$(document).ready(function () {

	//E-mail Ajax Send
	$("form").submit(function () { //Change
		var th = $(this);
		$.ajax({
			type: "POST",
			url: "mail.php", //Change
			data: $(this).serialize()
		}).done(function () {
			alert("Сообщение успешно отправлено!!!");
			setTimeout(function () {
				// Done Functions
				  $("form").trigger("reset");
				  $('.popup__close').trigger("click");
			}, 1000);
		});
		return false;
	});
});
