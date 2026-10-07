from models.place import Place
from models.project import Project


class ProjectDetail(Project):
    place: Place
