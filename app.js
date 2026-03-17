// AngularJS 1.8.2 Application Logic

var app = angular.module('todoApp', []);

app.controller('TodoController', ['$scope', function($scope) {
    // Initial data
    $scope.tasks = [
        { text: 'Aprender AngularJS 1.x', completed: true },
        { text: 'Configurar el sistema frontend', completed: true },
        { text: 'Agregar nuevas funcionalidades', completed: false }
    ];

    $scope.newTaskText = '';
    $scope.filterStatus = ''; // '' (All), true (Completed), false (Pending)

    // Add a new task
    $scope.addTask = function() {
        if ($scope.newTaskText.trim() === '') return;

        $scope.tasks.push({
            text: $scope.newTaskText,
            completed: false
        });

        $scope.newTaskText = ''; // Clear input
    };

    // Set filter status
    $scope.setFilter = function(status) {
        $scope.filterStatus = status;
    };

    // Delete a task
    $scope.deleteTask = function(index) {
        $scope.tasks.splice(index, 1);
    };

    // Clear all completed tasks
    $scope.clearCompleted = function() {
        $scope.tasks = $scope.tasks.filter(function(task) {
            return !task.completed;
        });
    };

}]);
