from enum import StrEnum
from pydantic_settings import BaseSettings, SettingsConfigDict
import os


class Mode(StrEnum):
    LOCAL = 'local'
    TEST = 'test'
    DEV = 'dev'
    PROD = 'prod'
    CLOUD = 'cloud'
    LOAD_TEST = 'load_test'


_MODE_TO_ENVFILE = {
    Mode.LOCAL: '.env',
    Mode.TEST: '.env.test',
    Mode.PROD: '.env.prod',
    Mode.DEV: '.env.dev',
    Mode.LOAD_TEST: '.env.test'
}


def get_environment() -> Mode:
    mode = os.getenv('MODE', 'local').upper()

    try:
        environment = Mode[mode]
        return environment
    except KeyError:
        raise ValueError(f'Invalid mode: {mode}')


def load_environment_from_file() -> str | None:
    environment_mode = get_environment()

    if environment_mode == Mode.CLOUD:
        print("Running in cloud environment, skipping .env files")
        # When env_file=None, Pydantic will read directly from your environment variables
        return None
    
    filename = _MODE_TO_ENVFILE[environment_mode]
    print(f'Trying to load config from {filename}')

    if not os.path.exists(filename):
        raise RuntimeError(f"File {filename} not found")
    return filename


class MongoConfig(BaseSettings):
    USERNAME: str = "user"
    PASSWORD: str = "password"
    DATABASE: str = "database"

    model_config = SettingsConfigDict(
        env_prefix="MONGO_",
        # When env_file=None, Pydantic will read directly from your environment variables
        env_file=load_environment_from_file(),
        extra="ignore",
    )

    @property
    def connection_string(self) -> str:
        return f"mongodb+srv://{self.USERNAME}:{self.PASSWORD}@cluster0.tliqhlj.mongodb.net/?appName=Cluster0"


class Auth0Config(BaseSettings):
    AUDIENCE: str = "https://your-api-identifier"
    DOMAIN: str = "your-tenant.auth0.com"
    CLIENT_ID: str = "your_client_id"
    CLIENT_SECRET: str = "your_client_secret"

    model_config = SettingsConfigDict(
        env_prefix="AUTH0_",
        env_file=load_environment_from_file(),
        extra="ignore",
    )


class CorsConfig(BaseSettings):
    MAIN_ORIGIN: str = "http://localhost:5173"

    model_config = SettingsConfigDict(
        env_prefix="CORS_",
        env_file=load_environment_from_file(),
        extra="ignore",
    )


class RoutingConfig(BaseSettings):
    API_KEY: str = ""
    BASE_URL: str = "https://api.openrouteservice.org"
    PROFILE: str = "foot-walking"
    TIMEOUT_S: float = 10.0

    model_config = SettingsConfigDict(
        env_prefix="ROUTING_",
        env_file=load_environment_from_file(),
        extra="ignore",
    )


class Config(BaseSettings):
    MODE: Mode = get_environment()
    MONGO: MongoConfig = MongoConfig()
    AUTH0: Auth0Config = Auth0Config()
    CORS: CorsConfig = CorsConfig()
    ROUTING: RoutingConfig = RoutingConfig()

    model_config = SettingsConfigDict(
        env_file=load_environment_from_file(),
        extra="ignore",
    )


config = Config()
print(f"Config.MODE = {config.MODE}")
print(f"Config.CORS.MAIN_ORIGIN = {config.CORS.MAIN_ORIGIN}")
