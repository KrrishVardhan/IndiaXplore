<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
header('Content-Type: application/json');

$connect = mysqli_connect("localhost", "root", "", "India");
if (!$connect) {
    die(json_encode(["error" => "Database connection failed: " . mysqli_connect_error()]));
}
if (isset($_GET['sNO'])) {
    $sno = intval($_GET['sNO']);

    // 1. Get State Details
    $stmtState = $connect->prepare("SELECT * FROM states WHERE sNO = ?");
    $stmtState->bind_param("i", $sno);
    $stmtState->execute();
    $resultState = $stmtState->get_result();
    $stateData = $resultState->fetch_assoc();
    $stmtState->close();

    // 2. Get Foods
    $stmtFoods = $connect->prepare("
        SELECT foods.fNO, foods.FoodName, foods.Description, foods.image_url
        FROM additional
        JOIN foods ON additional.fNO = foods.fNO
        WHERE additional.sNO = ?
    ");
    $stmtFoods->bind_param("i", $sno);
    $stmtFoods->execute();
    $resultFoods = $stmtFoods->get_result();

    $foodData = [];
    while ($row = $resultFoods->fetch_assoc()) {
        $foodData[] = $row;
    }
    $stmtFoods->close();

    // 3. Get Events for this state
    $stmtEvents = $connect->prepare("SELECT * FROM events WHERE sNO = ?");
    $stmtEvents->bind_param("i", $sno);
    $stmtEvents->execute();
    $resultEvents = $stmtEvents->get_result();
    
    $eventData = [];
    while ($row = $resultEvents->fetch_assoc()) {
        $eventData[] = $row;
    }
    $stmtEvents->close();

    // 4. Get Places for this state
    $stmtPlaces = $connect->prepare("SELECT * FROM places WHERE sNO = ?");
    $stmtPlaces->bind_param("i", $sno);
    $stmtPlaces->execute();
    $resultPlaces = $stmtPlaces->get_result();
    
    $placeData = [];
    while ($row = $resultPlaces->fetch_assoc()) {
        $placeData[] = $row;
    }
    $stmtPlaces->close();

    // 5. Get Festivals for this state
    $stmtFestivals = $connect->prepare("SELECT name, month, description FROM fest WHERE sNO = ?");
    $stmtFestivals->bind_param("i", $sno);
    $stmtFestivals->execute();
    $resultFestivals = $stmtFestivals->get_result();
    
    $festivalData = [];
    while ($row = $resultFestivals->fetch_assoc()) {
        $festivalData[] = $row;
    }
    $stmtFestivals->close();

    // 6. Get a Random Fact
    $randomFact = null;
    $queryFact = "SELECT factID, fact, stateName FROM facts ORDER BY RAND() LIMIT 1";
    $resultFact = mysqli_query($connect, $queryFact);
    if ($resultFact && $row = mysqli_fetch_assoc($resultFact)) {
        $randomFact = $row;
    }

    mysqli_close($connect);

    // Get Places
    echo json_encode([
        "state" => $stateData ?: ["error" => "State not found"],
        "foods" => $foodData,
        "festivals" => $festivalData,
        "events" => $eventData,
        "eventCount" => count($eventData),
        "randomFact" => $randomFact ?: ["error" => "No fact found"],
        "places" => $placeData
    ]);
}

elseif (isset($_GET['population'])) {
    $query = "SELECT Population FROM states";
    $result = mysqli_query($connect, $query);
    
    $populations = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $populations[] = $row['Population'];
    }
    
    mysqli_close($connect);
    echo json_encode(["populations" => $populations]);
} else {
    // Handle case when no valid parameter is provided
    mysqli_close($connect);
    echo json_encode(["error" => "No valid parameters provided"]);
}
?>