function AddStateStudentNumber() {
    // Get the hidden table row with State Student Number
    var $addStudentNumberRow = $j('#LPS-AddStudentStateNumber-Row');

    // Find the BOLD td that contains EXACTLY "Student Number"
    var studentNumberRow = $j('table.grid td.bold').filter(function () {
        return $j(this).text().trim() === 'Student Number';
    }).closest('tr');


    // If the student number row exists, proceed
    if (studentNumberRow.length > 0 && $addStudentNumberRow.length > 0) {
        // Insert after the student number row and show
        studentNumberRow.after($addStudentNumberRow);
        $addStudentNumberRow.show();

        // Clean up the temporary table wrapper
        $j('#LPS-AddStudentStateNumber-Table').remove();
    }
}

// Add delay to ensure page is fully loaded
$j(document).ready(function () {
    setTimeout(AddStateStudentNumber, 50);
});