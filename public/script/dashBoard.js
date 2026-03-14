 
 
 document.addEventListener("DOMContentLoaded", function () {
    const tbody = document.querySelector("tbody");
    const rows = Array.from(tbody.querySelectorAll("tr"));

    rows.forEach((row, i) => {
      const cell = row.querySelector(".index-cell");
      if (cell) {
        cell.textContent = i + 1;
      }
    });

   ;
  });

   document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("searchInput");
    const tableRows = document.querySelectorAll("tbody tr");

    searchInput.addEventListener("input", function () {
      const searchTerm = this.value.toLowerCase();

      tableRows.forEach(row => {
        const name = row.querySelector(".second")?.textContent.toLowerCase();
        const email = row.querySelector(".third")?.textContent.toLowerCase();

        if (name.includes(searchTerm) || email.includes(searchTerm)) {
          row.style.display = "";
        } else {
          row.style.display = "none";
        }
      });
    });
  });

// open and close add user modal

function openAddUserModal(){
    const modal = new bootstrap.Modal(document.getElementById('adduser'));
modal.show();
}

function closeAddUserModal(){
    document.getElementById('closeUserModal').style.display ='none';
}

// open and close edit user modal

function openEditUserModal(id,username,email){
    document.getElementById('editUserModal').style.display ='block';
    document.getElementById('editUserId').value = id;
     document.getElementById('editUserName').value = username;
    document.getElementById('editUserEmail').value =email;
}

function closeEditUserModal(){
    document.getElementById('editUserModal').style.display ='none';
}

// delete user function

function deleteUser(userId){
    document.getElementById('editUserModal').style.display ='none';
    Swal.fire({
    title: 'Are you sure?',
    text: "You won't be able to revert this!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Yes, delete it!',
    reverseButtons: true
  }).then((result) => {
    if (result.isConfirmed) {
      window.location.href = `/admin/delete-user/${userId}`;
    }
  });
}


function validateFormModal(form) {
    let isValid = true;
    
    const username = form.username;
    const email = form.email;
    const password = form.password;

    const usernameFeedback = username.parentElement.querySelector(".invalid-feedback");
    const emailFeedback = email.parentElement.querySelector(".invalid-feedback");
    const passwordFeedback = password.parentElement.querySelector(".invalid-feedback");


    usernameFeedback.textContent = "Please fill out this field.";
    emailFeedback.textContent = "Please fill out this field.";
    passwordFeedback.textContent = "Please fill out this field.";

    username.classList.remove("is-invalid");
    email.classList.remove("is-invalid");
    password.classList.remove("is-invalid");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!username.value.trim()) {
        username.classList.add("is-invalid");
        isValid = false;
    }else if (!emailPattern.test(email.value.trim())) {
        email.classList.add("is-invalid");
        emailFeedback.textContent = "Please enter a valid email address.";
        isValid = false;
    };

    if (!email.value.trim()) {
        email.classList.add("is-invalid");
        isValid = false;
    }

    if (!password.value.trim()) {
        password.classList.add("is-invalid");
        isValid = false;
    }


    return isValid;
}