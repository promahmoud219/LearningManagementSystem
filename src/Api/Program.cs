using LearningManagementSystem.Modules.CourseOffering.Application;
using LearningManagementSystem.Modules.CourseOffering.Infrastructure;

//using LearningManagementSystem.Modules.Enrollment.Application;
//using LearningManagementSystem.Modules.Enrollment.Infrastructure;

//using LearningManagementSystem.Modules.Student.Application;
//using LearningManagementSystem.Modules.Student.Infrastructure;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
    {
        policy
            .WithOrigins("http://localhost:5173", "http://127.0.0.1:5173")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});


builder.AddServiceDefaults();

builder.Services.AddControllers();

builder.Services.AddSwaggerGen();

//builder.Services
//    .AddEnrollmentApplication()
//    .AddEnrollmentInfrastructure(builder.Configuration);

//builder.Services
//    .AddStudentApplication()
//    .AddStudentInfrastructure(builder.Configuration);

builder.Services
    .AddCourseOfferingApplication()
    .AddCourseOfferingInfrastructure(builder.Configuration);

var app = builder.Build();

app.UseCors("Frontend");

app.MapDefaultEndpoints();

app.UseSwagger();
app.UseSwaggerUI();

app.MapControllers();

app.Run();

