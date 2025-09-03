using Microsoft.AspNetCore.Mvc;
using System.Net.Http.Json;

namespace BookAppAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RecommendationController : ControllerBase
    {
        private readonly HttpClient _httpClient;

        public RecommendationController(IHttpClientFactory httpClientFactory)
        {
            _httpClient = httpClientFactory.CreateClient();
        }

        [HttpGet("{query}")]
        public async Task<IActionResult> GetRecommendations(string query)
        {
            var response = await _httpClient.GetFromJsonAsync<object>(
                $"https://openlibrary.org/search.json?q={query}"
            );

            return Ok(response);
        }
    }
}
