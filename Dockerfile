FROM node:22-slim AS node

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY --from=node /usr/local/bin/ /usr/local/bin/
COPY --from=node /usr/local/lib/node_modules/ /usr/local/lib/node_modules/

# Restore NuGet and npm dependencies first for layer caching
COPY ["WebPortfolio.csproj", "./"]
COPY ["package.json", "package-lock.json*", "./"]
RUN dotnet restore "WebPortfolio.csproj"
RUN npm install

COPY . .
RUN dotnet publish "WebPortfolio.csproj" -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app

ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080

COPY --from=build /app/publish .

USER app
ENTRYPOINT ["dotnet", "WebPortfolio.dll"]