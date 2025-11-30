<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
header('Content-Type: application/json');

$connect = mysqli_connect("localhost", "root", "", "India");
if (!$connect) {
    die(json_encode(["error" => "Database connection failed: " . mysqli_connect_error()]));
}

if (isset($_GET['sNO'])) {
    $sNO = intval($_GET['sNO']);

    $stmtState = $connect->prepare("SELECT * FROM events WHERE sNO = ?");
    $stmtState->bind_param("i", $sNO);
    $stmtState->execute();
    $resultState = $stmtState->get_result();
    
    $stateData = [];
    while ($row = $resultState->fetch_assoc()) {
        $stateData[] = $row;
    }
    
    $stmtState->close();
    mysqli_close($connect);

    if (count($stateData) > 0) {
        echo json_encode([
            "events" => $stateData,
            "count" => count($stateData)
        ]);
    } else {
        echo json_encode([
            "events" => [],
            "error" => "No events found for this state"
        ]);
    }
} else {
    echo json_encode(["error" => "sNO parameter is required"]);
}
?>