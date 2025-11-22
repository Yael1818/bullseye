if(null === localStorage.getItem("isRefresh0"))
{
  localStorage.setItem("isRefresh0",true);
  location.reload();
}
document.addEventListener("DOMContentLoaded", function() {
    var paragraph = document.getElementById("name");
    var colors = ["red","green","blue","perpule","deeppink","fuchsia","mediumturquoise"];
    var currentIndex = 0;

    setInterval(function() {
        var words = paragraph.textContent.split(" ");
        var newContent = "";

        for (var i = 0; i < words.length; i++) {
            if (words[i] === "cake" || words[i] === "geussing") {
                newContent += '<span style="color: ' + colors[currentIndex] + ';">' + words[i] + '</span>';
            } else {
                newContent += words[i];
            }

            if (i < words.length - 1) {
                newContent += " ";
            }
        }

        paragraph.innerHTML = newContent;
        currentIndex = (currentIndex + 1) % colors.length;
    }, 300); // Change color every second (adjust as needed)
});
document.addEventListener("DOMContentLoaded", function() {
  
    const links = document.querySelectorAll("#links-container a");
  
    links.forEach(function(link) {
      link.addEventListener("mouseenter", function() {
        // Apply pulse animation
        link.style.transform = "scale(1.1)";
        link.style.boxShadow = "0 0 20px rgba(0, 0, 0, 0.5)"; // Increase shadow effect
        link.style.color = "#000011"; // Change color on hover
      });
  
      link.addEventListener("mouseleave", function() {
        // Reset animation
        link.style.transform = "scale(1)";
        link.style.boxShadow = "none";
        link.style.color = "#dc143c"; // Reset color on mouse leave
      });
    });
  });

  function handleSubmit(event) {
    localStorage.setItem("isRefresh0",null);
    var username = document.getElementById('usernameInput').value;
    localStorage.setItem('name', username);
    if(document.getElementById('usernameInput').value==''){
      localStorage.setItem('name', 'אנונימי');
    }
  }
  
