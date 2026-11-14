// 1. CONDITIONAL LOGIC FUNCTION
    function handleOccupationChange() {
      const occupation = document.getElementById('occupation').value;
      const companyGroup = document.getElementById('companyGroup');

      if (occupation === 'employed') {
        companyGroup.classList.remove('hidden'); // Show company input
      } else {
        companyGroup.classList.add('hidden');    // Hide company input
      }
    }

    // 2. ADD DYNAMIC ROW FUNCTION
    function addSkillRow() {
      const container = document.getElementById('skillsContainer');const newRow = document.createElement('div');
      newRow.className = 'dynamic-row';
      newRow.innerHTML = `
        <input type="text" placeholder="e.g. React, CSS, Python" required>
        <button type="button" class="btn-remove" onclick="removeRow(this)">X</button>
      `;
      container.appendChild(newRow);
    }

    // 3. REMOVE DYNAMIC ROW FUNCTION
    function removeRow(button) {
      const container = document.getElementById('skillsContainer');
      // Only remove if there's more than one row left
      if (container.children.length > 1) {
        button.parentElement.remove();
      } else {
        alert("You must keep at least one skill entry.");
      }
    }
    function handleSubmit(event) {
      event.preventDefault();
      const name = document.getElementById('fullName').value;
      const occupation = document.getElementById('occupation').value;
      
      // Gather all dynamic skill inputs into an array
      const skillInputs = document.querySelectorAll('#skillsContainer input');
      const skills = Array.from(skillInputs).map(input => input.value);

      alert(`Form Submitted Successfully!\nName: ${name}\nOccupation: ${occupation}\nSkills: ${skills.join(', ')}`);
    }