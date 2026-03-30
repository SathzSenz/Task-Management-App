<?php

namespace App\Http\Controllers;

use App\Models\Task;
use Illuminate\Http\Request;
use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;

class TaskController extends Controller
{
    public function index(Request $request)
    {
        return Task::where('user_id',$request->user()->id)->get();
    }

    public function store(StoreTaskRequest $request)
    {
        return Task::create([
            ...$request->validated(),
            'user_id'=>$request->user()->id
        ]);
    }

    public function update(UpdateTaskRequest $request,$id)
    {
        $task = Task::where('user_id',$request->user()->id)->findOrFail($id);

        $task->update($request->validated());

        return $task;
    }

    public function destroy(Request $request,$id)
    {
        $task = Task::where('user_id',$request->user()->id)->findOrFail($id);

        $task->delete();

        return response()->json([
            'message'=>'Deleted'
        ]);
    }
}